'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowDown, ArrowRight, ChevronsLeftRight, ChevronsUpDown, Store, Users } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from 'motion/react';
import { Button, LinkButton } from '@/components/ui/Button';
import { PathDiagram } from '@/components/path/PathDiagram';
import { choosePath, useGateOpen, usePath } from '@/components/path/PathProvider';
import { PATHS, otherPath, type PathContent, type PathId } from '@/content/paths';
import { cn } from '@/lib/utils';

// Past these, letting go of the line chooses the side it was dragged towards.
const CHOOSE_FIRST = 0.62;
const CHOOSE_SECOND = 0.38;

const splitFor = (path: PathId | null, peek: PathId | null) =>
  path === 'software' ? 1 : path === 'agentic' ? 0 : peek === 'software' ? 0.55 : peek === 'agentic' ? 0.45 : 0.5;

/**
 * The first screen: two blueprints, split by a line.
 *
 * Websites & apps on blueprint paper, AI workflows on the cobalt sheet, one
 * on each side of a line the visitor can drag (side by side from md up,
 * top and bottom on a phone). Each sheet is a full screen: its words sit
 * on its own side and its diagram on the far side, under the other sheet.
 * Drag the line, or press a side's button, and that sheet opens across the
 * whole screen: the diagram of what it does for the business slides into
 * view, the page unlocks, and everything below follows that path. The line
 * stays docked at the edge, so the other blueprint is one click away.
 */
export function Hero() {
  const path = usePath();
  const gateOpen = useGateOpen();
  const rootRef = useRef<HTMLElement>(null);
  const [peek, setPeek] = useState<PathId | null>(null);
  const [value, setValue] = useState(50);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const target = splitFor(path, peek);
  const split = useSpring(0.5, { stiffness: 110, damping: 22, mass: 0.9 });

  useEffect(() => {
    if (!drag.current) split.set(target);
  }, [target, split]);

  useMotionValueEvent(split, 'change', (v) => {
    rootRef.current?.style.setProperty('--split', v.toFixed(4));
    setValue(Math.round(v * 100));
  });

  const settle = (v: number) => {
    const next: PathId | null = v > CHOOSE_FIRST ? 'software' : v < CHOOSE_SECOND ? 'agentic' : path;
    if (next) choosePath(next);
    setPeek(null);
    split.set(splitFor(next, null));
  };

  const fractionAt = (e: PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect();
    const wide = window.matchMedia('(min-width: 768px)').matches;
    const f = wide ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height;
    return Math.min(1, Math.max(0, f));
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
    d.moved = true;
    split.jump(fractionAt(e));
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    // A press without a drag: once a side is open, it swaps to the other.
    if (!d.moved) {
      if (path) choosePath(otherPath(path));
      return;
    }
    settle(split.get());
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = 0.06;
    const v = split.get();
    if (['ArrowLeft', 'ArrowUp'].includes(e.key)) split.jump(Math.max(0, v - step));
    else if (['ArrowRight', 'ArrowDown'].includes(e.key)) split.jump(Math.min(1, v + step));
    else if (e.key === 'Home') return void (e.preventDefault(), choosePath('agentic'));
    else if (e.key === 'End') return void (e.preventDefault(), choosePath('software'));
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (path && v === splitFor(path, null)) choosePath(otherPath(path));
      else settle(v);
      return;
    }
    else return;
    e.preventDefault();
  };

  const peekOn = (id: PathId) => (e: PointerEvent) => {
    if (!path && e.pointerType === 'mouse') setPeek(id);
  };
  const peekOff = () => setPeek(null);

  const other = path ? PATHS[otherPath(path)] : null;

  return (
    <section
      id="brief"
      ref={rootRef}
      data-gate={gateOpen ? 'open' : 'closed'}
      data-docked={path ? '' : undefined}
      aria-label="Choose your Clueprint"
      className="relative h-dvh min-h-[40rem] overflow-hidden"
      style={{ '--split': 0.5 } as CSSProperties}
    >
      <Sheet
        content={PATHS.agentic}
        open={path === 'agentic'}
        hidden={path === 'software'}
        onPointerEnter={peekOn('agentic')}
        onPointerLeave={peekOff}
      />
      <Sheet
        content={PATHS.software}
        first
        open={path === 'software'}
        hidden={path === 'agentic'}
        onPointerEnter={peekOn('software')}
        onPointerLeave={peekOff}
      />

      {/* The line between the two sheets. */}
      <div
        aria-hidden="true"
        className="split-line pointer-events-none absolute inset-x-0 z-10 h-[2px] -translate-y-1/2 bg-[var(--split-line)] shadow-[0_0_0_1px_rgba(255,255,255,0.25),0_0_24px_rgba(42,91,176,0.45)] md:inset-x-auto md:h-full md:w-[2px] md:-translate-x-1/2 md:translate-y-0"
      />

      {/* The handle: drag it, press it, or use the arrow keys. */}
      <div className="split-handle absolute right-4 z-20 -translate-y-1/2 md:right-auto md:-translate-x-1/2">
        <button
          type="button"
          role="slider"
          aria-label={path ? `Switch to ${PATHS[otherPath(path)].name}` : 'Follow your clue. Drag to choose.'}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${PATHS.software.name} ${value}%, ${PATHS.agentic.name} ${100 - value}%`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
          className="glass-ink flex h-14 w-14 cursor-grab touch-none items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95 active:cursor-grabbing"
        >
          <ChevronsLeftRight className="hidden h-6 w-6 md:block" aria-hidden="true" />
          <ChevronsUpDown className="h-6 w-6 md:hidden" aria-hidden="true" />
        </button>

        <AnimatePresence mode="wait">
          {gateOpen ? (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.8 }}
              className="glass-chip pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-foreground md:hidden"
            >
              Follow your clue. Drag to choose.
            </motion.span>
          ) : other ? (
            <motion.button
              key={other.id}
              type="button"
              onClick={() => choosePath(other.id)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className={cn(
                'glass-chip absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                other.id === 'agentic' ? 'right-full mr-3' : 'max-md:right-full max-md:mr-3 md:left-full md:ml-3'
              )}
            >
              Need {other.phrase} instead?
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Wide screens: the hint stands at the foot of the line, clear of both sides' words. */}
      <motion.span
        className="split-hint glass-chip pointer-events-none absolute bottom-8 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: gateOpen ? 1 : 0 }}
        transition={{ delay: gateOpen ? 0.8 : 0, duration: 0.4 }}
      >
        Follow your clue. Drag to choose.
      </motion.span>

      {/* The name, across both sheets: drawn twice, once in each sheet's
          colours, each copy cut along the same line as its sheet. Drag the
          line and the colour change travels through the letters. It lifts
          away once a side is chosen. */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[15]"
        initial={false}
        animate={{ opacity: gateOpen ? 1 : 0, y: gateOpen ? 0 : -40 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="sheet-cobalt absolute inset-0" aria-hidden="true">
          <BigTitle />
        </div>
        <div className="sheet-paper split-first absolute inset-0">
          <BigTitle heading />
        </div>
      </motion.div>
    </section>
  );
}

interface SheetProps {
  content: PathContent;
  /** The websites & apps sheet: on top, its words on the first side. */
  first?: boolean;
  open: boolean;
  /** Fully covered by the other sheet: out of the tab order too. */
  hidden: boolean;
  onPointerEnter: (e: PointerEvent) => void;
  onPointerLeave: () => void;
}

function Sheet({ content, first = false, open, hidden, onPointerEnter, onPointerLeave }: SheetProps) {
  const Icon = first ? Store : Users;
  return (
    <div
      className={cn(
        'bp-sheet absolute inset-0',
        content.sheet === 'paper' ? 'sheet-paper' : 'sheet-cobalt',
        first && 'split-first z-[1]'
      )}
      inert={hidden}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="grid h-full grid-rows-2 md:grid-cols-2 md:grid-rows-1">
        {/* The words: what it is, who it's for, and the way in. */}
        <div
          className={cn(
            'flex flex-col px-6 sm:px-10 md:justify-center md:px-[5vw] xl:px-[6vw]',
            first ? 'row-start-1 justify-end pb-14 pt-24 md:col-start-1 md:pb-0 md:pt-[20vh]' : 'row-start-2 justify-start pt-14 md:col-start-2 md:row-start-1 md:pb-0 md:pt-[20vh]'
          )}
        >
          <span className="glass-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-foreground">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {first ? 'For your customers' : 'For your team'}
          </span>
          <h2 className="text-3d mt-4 text-[clamp(2.4rem,4.8vw,4.75rem)] font-black leading-[0.95] tracking-[-0.045em] text-foreground text-balance sm:mt-5">
            {content.name}
          </h2>
          <p className="mt-3 max-w-md font-serif text-[clamp(1.15rem,1.6vw,1.5rem)] italic leading-snug text-foreground sm:mt-4">
            {content.kicker}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">{content.pitch}</p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
            {open ? (
              <>
                <LinkButton href="#contact" size="lg">
                  Start my Clueprint
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton href="#fit" variant="outline" size="lg" className="max-sm:hidden">
                  See how it works
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </>
            ) : (
              <Button size="lg" onClick={() => choosePath(content.id)}>
                {content.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        {/* The far side: what it does for you, seen once this sheet opens. */}
        <div
          className={cn(
            'flex flex-col justify-center px-6 sm:px-10 md:px-[4vw]',
            first ? 'row-start-2 pb-8 md:col-start-2 md:row-start-1 md:pb-0' : 'row-start-1 pt-20 md:col-start-1 md:pt-0'
          )}
        >
          <motion.div
            className="mx-auto w-full max-w-[36rem]"
            animate={{ opacity: open ? 1 : 0.35, scale: open ? 1 : 0.96 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <PathDiagram content={content} />
            <p className="mt-4 hidden max-w-md text-sm leading-relaxed text-muted-foreground md:block">
              <span className="font-semibold text-foreground">How the Clueprint does it. </span>
              {content.how}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * "The Blueprint", set big. On a phone it sits left, on the line between
 * the two sheets; from md up it is centred across the top, over the line.
 */
function BigTitle({ heading = false }: { heading?: boolean }) {
  const Tag = heading ? 'h1' : 'p';
  return (
    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 md:top-[7vh] md:translate-y-0 md:px-0 md:text-center">
      <Tag
        aria-label="The Clueprint"
        className="text-3d whitespace-nowrap text-[clamp(2.4rem,9.2vw,9.5rem)] font-black leading-[0.9] tracking-[-0.055em] text-foreground"
      >
        The <ClueC />lueprint
      </Tag>
      <p className="mt-4 hidden font-serif text-[clamp(1.1rem,1.5vw,1.5rem)] italic text-foreground md:block">
        Every great build starts with a clue.
      </p>
    </div>
  );
}

/**
 * The clue in the name. The C starts a little small; a magnifying glass
 * draws itself round it in the blueprint's thin ink line, handle out to
 * the lower left, and the C swells under the lens. Once, on load. Drawn in
 * the letter's own colour, so it changes with the sheet like the rest.
 * With reduced motion, the finished state shows straight away.
 */
function ClueC() {
  const still = useReducedMotion();
  const draw = (delay: number, duration: number) =>
    still
      ? { initial: false as const }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.01 } },
        };
  return (
    <span className="relative inline-block">
      <motion.span
        className="inline-block origin-[50%_55%]"
        initial={still ? false : { scale: 0.8 }}
        animate={{ scale: 1.1 }}
        transition={{ delay: 1.75, type: 'spring', stiffness: 170, damping: 13 }}
      >
        C
      </motion.span>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-[-0.2em] top-[-0.09em] h-[1.14em] w-[1.14em] overflow-visible opacity-80"
      >
        <motion.circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" {...draw(0.5, 1.1)} />
        <motion.path d="M19 81 L-6 106" stroke="currentColor" strokeWidth={4.5} strokeLinecap="round" {...draw(1.5, 0.35)} />
      </svg>
    </span>
  );
}

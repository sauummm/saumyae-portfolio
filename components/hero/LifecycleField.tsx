'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AppWindow,
  BrainCircuit,
  Cloud,
  Database,
  FileSearch,
  FlaskConical,
  Gauge,
  GitMerge,
  Hammer,
  History,
  KeyRound,
  Layers,
  Lock,
  MessagesSquare,
  Plug,
  ScrollText,
  Server,
  ShieldAlert,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type Layer = { name: string; note: string; Icon: LucideIcon };
type Group = { id: 'sdlc' | 'aidlc'; title: string; stages: Layer[] };

/**
 * The layers of the two stacks the hero is about, in order from what people
 * touch down to what keeps it running. The notes stay general where the
 * work does: no tool is named that the project files do not name.
 */
const LIFECYCLES: Group[] = [
  {
    id: 'sdlc',
    title: 'Software stack',
    stages: [
      { name: 'Frontend', note: 'Angular, React, Next.js', Icon: AppWindow },
      { name: 'Backend APIs', note: 'ASP.NET Core, Spring Boot, REST', Icon: Server },
      { name: 'Security', note: 'JWT auth, role-based access', Icon: Lock },
      { name: 'Message services', note: 'Async events between services', Icon: MessagesSquare },
      { name: 'Caching', note: 'Hot reads without the round trip', Icon: Zap },
      { name: 'Database', note: 'SQL Server, PostgreSQL, MySQL', Icon: Database },
      { name: 'Testing', note: 'Unit, integration, end to end', Icon: FlaskConical },
      { name: 'DevOps', note: 'Azure DevOps CI/CD pipelines', Icon: GitMerge },
      { name: 'Cloud', note: 'Microsoft Azure hosting', Icon: Cloud },
      { name: 'Monitoring', note: 'Logs, metrics and alerts', Icon: Activity },
    ],
  },
  {
    id: 'aidlc',
    title: 'Agentic AI stack',
    stages: [
      { name: 'AI model API', note: 'The LLM the agent thinks with', Icon: BrainCircuit },
      { name: 'System prompt', note: "The agent's role and rules", Icon: ScrollText },
      { name: 'Role-based access', note: 'Who can make it do what', Icon: KeyRound },
      { name: 'Context', note: 'What the model sees each turn', Icon: Layers },
      { name: 'RAG and vectors', note: 'Answers grounded in your data', Icon: FileSearch },
      { name: 'MCP', note: 'Tools and data over Model Context Protocol', Icon: Plug },
      { name: 'Tool calling', note: 'The agent acts through APIs', Icon: Hammer },
      { name: 'Memory', note: 'State that outlasts one turn', Icon: History },
      { name: 'Guardrails', note: 'Inputs and outputs kept in bounds', Icon: ShieldAlert },
      { name: 'Evals', note: 'Quality measured, not guessed', Icon: Gauge },
    ],
  },
];

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Lane = { y: number; xs: number[]; scatter: [number, number][] };
type Geo = { w: number; h: number; narrow: boolean; chip: number; lanes: Record<Group['id'], Lane> };

/**
 * Where everything sits for a box of w by h. Deterministic, so the intro's
 * copy and the hero's copy of the field put every chip in the same place.
 */
function geometry(w: number, h: number): Geo {
  const narrow = w < 640;
  const chip = narrow ? 30 : 46;
  const lanes = {} as Geo['lanes'];
  LIFECYCLES.forEach((g, gi) => {
    const n = g.stages.length;
    const top = gi === 0;
    const y = h * (top ? (narrow ? 0.135 : 0.16) : narrow ? 0.875 : 0.81);
    const gap = narrow ? (w - 24 - chip) / (n - 1) : Math.min(100, (w * 0.62) / (n - 1));
    const x0 = w / 2 - (gap * (n - 1)) / 2;
    const r = seeded(top ? 97 : 211);
    // Scattered out of order, so lining up is a visible rearrangement.
    const perm = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    let scatter: [number, number][];
    if (narrow) {
      // Two loose rows of five on a phone.
      const rows = top ? [0.1, 0.165] : [0.84, 0.905];
      const cols = Math.ceil(n / 2);
      scatter = g.stages.map((_, i) => {
        const k = perm[i], col = k % cols, row = Math.floor(k / cols);
        return [w * (0.08 + (0.84 * (col + 0.5 + (r() - 0.5) * 0.5)) / cols), h * (rows[row] + (r() - 0.5) * 0.02)];
      });
    } else {
      const [ya, yb] = top ? [0.09, 0.21] : [0.77, 0.9];
      scatter = g.stages.map((_, i) => [w * (0.05 + (0.9 * (perm[i] + 0.2 + 0.6 * r())) / n), h * (ya + (yb - ya) * r())]);
    }
    lanes[g.id] = { y, xs: g.stages.map((_, i) => x0 + i * gap), scatter };
  });
  return { w, h, narrow, chip, lanes };
}

interface LifecycleFieldProps {
  /** The intro's copy: hidden from assistive tech and out of the tab order. */
  mirror?: boolean;
  /** Called when a chip is clicked with a mouse or pen (the intro breaks the glass there). */
  onPress?: (x: number, y: number) => void;
}

/**
 * The layers of both stacks, drifting loose in the background as glass
 * tiles. Point at one (or focus it) and its whole stack falls into line, in
 * order, and the layer under the pointer is named. The line holds while the pointer is
 * on it and lets go a moment after it leaves.
 */
export function LifecycleField({ mirror = false, onPress }: LifecycleFieldProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [lined, setLined] = useState<Record<Group['id'], boolean>>({ sdlc: false, aidlc: false });
  const [active, setActive] = useState<string | null>(null);
  const hold = useRef<Record<Group['id'], { inside: number; min: number; timer?: number }>>({
    sdlc: { inside: 0, min: 0 },
    aidlc: { inside: 0, min: 0 },
  });
  const linedRef = useRef(lined);
  useEffect(() => {
    linedRef.current = lined;
  }, [lined]);
  const pointerType = useRef('mouse');

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setGeo(geometry(box.clientWidth, box.clientHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    const timers = hold.current;
    return () => {
      ro.disconnect();
      clearTimeout(timers.sdlc.timer);
      clearTimeout(timers.aidlc.timer);
    };
  }, []);

  const engage = useCallback((gid: Group['id']) => {
    const h = hold.current[gid];
    h.inside += 1;
    clearTimeout(h.timer);
    // Lined up from loose: the chips slide out from under the pointer, so
    // the line holds a little while even if the pointer never follows.
    if (!linedRef.current[gid]) h.min = performance.now() + 2200;
    setLined((l) => (l[gid] ? l : { ...l, [gid]: true }));
  }, []);

  const disengage = useCallback((gid: Group['id']) => {
    const h = hold.current[gid];
    h.inside = Math.max(0, h.inside - 1);
    clearTimeout(h.timer);
    const wait = Math.max(600, h.min - performance.now());
    h.timer = window.setTimeout(() => {
      if (h.inside > 0) return;
      setLined((l) => ({ ...l, [gid]: false }));
      setActive((a) => (a?.startsWith(gid) ? null : a));
    }, wait);
  }, []);

  return (
    <div ref={boxRef} className="pointer-events-none absolute inset-0 z-20" aria-hidden={mirror || undefined}>
      {geo &&
        LIFECYCLES.map((g) => {
          const lane = geo.lanes[g.id];
          const isLined = lined[g.id];
          const below = g.id === 'sdlc';
          const last = g.stages.length - 1;
          return (
            <div key={g.id} role={mirror ? undefined : 'list'} aria-label={mirror ? undefined : g.title}>
              {/* While lined, the whole lane counts as "on the line". */}
              <div
                className={cn('absolute inset-x-0', isLined && 'pointer-events-auto')}
                style={{ top: lane.y - geo.chip, height: geo.chip * 2 }}
                onPointerEnter={() => engage(g.id)}
                onPointerLeave={() => disengage(g.id)}
                onClick={(e) => onPress?.(e.clientX, e.clientY)}
              />
              <div
                data-paint
                className="absolute h-px origin-left bg-foreground/25 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  left: lane.xs[0],
                  top: lane.y,
                  width: lane.xs[last] - lane.xs[0],
                  opacity: isLined ? 1 : 0,
                  transform: `scaleX(${isLined ? 1 : 0})`,
                }}
              />
              {!geo.narrow && (
                <span
                  className="absolute whitespace-nowrap text-right text-sm text-muted-foreground transition-opacity duration-300"
                  style={{ right: geo.w - (lane.xs[0] - geo.chip / 2 - 18), top: lane.y - 10, opacity: isLined ? 1 : 0 }}
                >
                  {g.title}
                </span>
              )}
              {g.stages.map((s, i) => {
                const key = `${g.id}-${i}`;
                const [sx, sy] = lane.scatter[i];
                const x = isLined ? lane.xs[i] : sx;
                const y = isLined ? lane.y : sy;
                const named = active === key;
                return (
                  <motion.div
                    key={key}
                    role={mirror ? undefined : 'listitem'}
                    className="pointer-events-auto absolute left-0 top-0"
                    style={{ width: geo.chip, height: geo.chip }}
                    initial={false}
                    animate={{ x: x - geo.chip / 2, y: y - geo.chip / 2 }}
                    transition={{ type: 'spring', stiffness: 170, damping: 19, mass: 0.9, delay: isLined ? i * 0.035 : (last - i) * 0.025 }}
                  >
                    <span
                      className={cn('block', !isLined && 'lc-float')}
                      style={{ '--lc-d': `${5.5 + (i % 3) * 0.9}s`, '--lc-delay': `${-i * 0.8}s` } as CSSProperties}
                    >
                      <button
                        type="button"
                        tabIndex={mirror ? -1 : 0}
                        aria-label={`${s.name}: ${s.note}`}
                        data-paint
                        className={cn(
                          'glass-chip flex cursor-pointer items-center justify-center rounded-[30%] transition-[color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          named ? 'scale-110 text-foreground' : 'text-foreground/75'
                        )}
                        style={{ width: geo.chip, height: geo.chip }}
                        onPointerDown={(e: PointerEvent) => (pointerType.current = e.pointerType)}
                        onPointerEnter={() => {
                          engage(g.id);
                          setActive(key);
                        }}
                        onPointerLeave={() => {
                          setActive((a) => (a === key ? null : a));
                          disengage(g.id);
                        }}
                        onFocus={() => {
                          engage(g.id);
                          setActive(key);
                        }}
                        onBlur={() => {
                          setActive((a) => (a === key ? null : a));
                          disengage(g.id);
                        }}
                        onClick={(e) => {
                          if (onPress && pointerType.current !== 'touch' && e.detail) onPress(e.clientX, e.clientY);
                          else {
                            engage(g.id);
                            setActive(key);
                            disengage(g.id);
                          }
                        }}
                      >
                        <s.Icon data-icon={key} className="h-[46%] w-[46%]" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </span>
                    <span
                      data-paint
                      className={cn(
                        'glass-chip pointer-events-none absolute whitespace-nowrap rounded-xl px-3 py-2 transition-opacity duration-200',
                        below ? 'top-[calc(100%+0.6rem)]' : 'bottom-[calc(100%+0.6rem)]',
                        // Kept on screen: a label near an edge opens away from it.
                        x < geo.w * 0.28 ? 'left-0 text-left' : x > geo.w * 0.72 ? 'right-0 text-right' : 'left-1/2 -translate-x-1/2 text-center'
                      )}
                      style={{ opacity: named ? 1 : 0 }}
                    >
                      <span className="block text-sm font-medium text-foreground">{s.name}</span>
                      <span className="block text-xs text-muted-foreground">{s.note}</span>
                    </span>
                  </motion.div>
                );
              })}
            </div>
          );
        })}
    </div>
  );
}

'use client';

import { ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { LinkButton } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { LifecycleField } from '@/components/hero/LifecycleField';
import { LocalClock } from '@/components/hero/LocalClock';
import { useIntroReady } from '@/components/intro/Intro';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';

const ROLE = 'Tell us what you do and what you want.';

// The promise, the two stacks it covers, and how the page shows it.
const LINES = [
  'We turn your business, or the idea of one, into a blueprint you can see.',
  'Then we build it, every layer: the software stack and the agentic AI on top of it.',
  'Scroll on, and the blueprint behind this page draws itself as the journey goes.',
];

interface HeroFaceProps {
  /**
   * `hero` is the page's first screen. `intro` is the same screen drawn on the
   * black glass: every part that only the hero has (the actions, the meta row)
   * still takes its space but is invisible, so the two line up exactly.
   */
  mode: 'hero' | 'intro';
  /** Intro only: a click on a stage chip breaks the glass there. */
  onPress?: (x: number, y: number) => void;
}

/**
 * The first screen, shared by the hero and the intro so that when the glass
 * breaks the page underneath is the same page, in the other colours.
 */
export function HeroFace({ mode, onPress }: HeroFaceProps) {
  const intro = mode === 'intro';
  const ready = useIntroReady();
  const Name = intro ? 'p' : 'h1';
  const show = !intro && ready;

  return (
    <div className="relative h-full w-full" aria-hidden={intro || undefined}>
      <LifecycleField mirror={intro} onPress={onPress} />

      <div
        className={cn(
          'relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 text-center',
          intro && 'pointer-events-none'
        )}
      >
        <Name
          data-name
          className="text-[clamp(3.4rem,9vw,9rem)] font-black leading-[0.9] tracking-[-0.055em] text-balance text-foreground text-3d sm:whitespace-nowrap"
        >
          {site.name}
        </Name>
        <p className="mt-4 font-serif text-[clamp(1.15rem,2.3vw,2rem)] italic leading-tight text-muted-foreground sm:mt-5">
          {ROLE}
        </p>
        <div className="mt-5 max-w-[46rem] space-y-1.5 lg:max-w-[62rem] text-sm leading-relaxed text-foreground/75 text-pretty sm:text-lg">
          {LINES.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <motion.div
          className={cn('mt-7 flex flex-wrap items-center justify-center gap-2 max-sm:[&_a]:h-12 max-sm:[&_a]:px-5 sm:gap-3', intro && 'invisible')}
          initial={intro ? false : { opacity: 0, y: 16 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <Magnetic>
            <LinkButton href="#contact" size="lg" tabIndex={intro ? -1 : undefined}>
              Start your blueprint
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </Magnetic>
          <Magnetic>
            <LinkButton href="#journey" variant="outline" size="lg" tabIndex={intro ? -1 : undefined}>
              <Compass className="h-4 w-4" aria-hidden="true" />
              See how it works
            </LinkButton>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div
        className={cn(
          'absolute inset-x-0 bottom-5 z-10 mx-auto hidden max-w-7xl items-center justify-between px-6 text-sm text-muted-foreground sm:flex',
          intro && 'invisible'
        )}
        initial={intro ? false : { opacity: 0 }}
        animate={show ? { opacity: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <span className="glass-chip inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground">
          Taking on new blueprints
        </span>
        <span>
          Hyderabad, <LocalClock />
        </span>
      </motion.div>
    </div>
  );
}

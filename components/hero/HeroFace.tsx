'use client';

import { ArrowRight, FileText, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { Button, LinkButton } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { LifecycleField } from '@/components/hero/LifecycleField';
import { LocalClock } from '@/components/hero/LocalClock';
import { useIntroReady } from '@/components/intro/Intro';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';

const ROLE = 'Software engineer and AI engineer in Hyderabad';

// The line that ties the two stacks together, then one line for each.
const LINES = [
  'I work across every layer of both stacks: the software one and the agentic one.',
  'I take software from plan to production: .NET and Spring Boot APIs, Angular and React frontends, SQL Server, Azure.',
  'Then I build the AI that runs on it: agents with context, tools and evaluation, offline RAG pipelines, real-time vision.',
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
            <LinkButton href="#projects" size="lg" tabIndex={intro ? -1 : undefined}>
              View the work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </Magnetic>
          <Magnetic>
            <LinkButton href="#contact" variant="outline" size="lg" tabIndex={intro ? -1 : undefined}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get in touch
            </LinkButton>
          </Magnetic>
          {/* Honesty rule: no src yet means no dead download link. */}
          {site.resume.status === 'ready' && site.resume.src ? (
            <LinkButton href={site.resume.src} external variant="ghost" size="lg" tabIndex={intro ? -1 : undefined}>
              <FileText className="h-4 w-4" aria-hidden="true" />
              Résumé
            </LinkButton>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="hidden sm:inline-flex"
              disabled
              aria-disabled="true"
              title={site.resume.note ?? 'Résumé coming soon'}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Résumé
            </Button>
          )}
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
          Available for new projects
        </span>
        <span>
          Hyderabad, <LocalClock />
        </span>
      </motion.div>
    </div>
  );
}

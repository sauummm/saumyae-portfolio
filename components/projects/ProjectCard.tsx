'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PALETTE_GLOW, PALETTE_ORB, PALETTE_TEXT } from '@/lib/accentColors';
import { cn } from '@/lib/utils';
import type { ConfidentialLevel, Project } from '@/types';

const MotionLink = motion.create(Link);

// Cap the stack row so a long list can't blow out the card; the rest collapses to "+N".
const MAX_STACK = 5;

// Non-public postures earn a visible pill; `public` shows none.
const disclosureLabel: Record<ConfidentialLevel, string | null> = {
  public: null,
  sanitized: 'Sanitized demo',
  confidential: 'Confidential',
};

interface ProjectCardProps {
  project: Project;
  /** Wide bento tile — bigger title, summary always visible. */
  wide?: boolean;
}

/**
 * A glass case-study tile. No images anywhere (see content/projects.ts for
 * the disclosure rules) — the card is typographic: a big title, and a pool of the project's accent color glowing under the glass.
 * Hover / focus lifts the tile, swells the glow, turns the arrow, and
 * unfolds the summary (wide tiles show it from the start).
 */
export function ProjectCard({ project, wide = false }: ProjectCardProps) {
  const shownStack = project.stack.slice(0, MAX_STACK);
  const overflow = project.stack.length - shownStack.length;
  const disclosure = disclosureLabel[project.confidential];

  return (
    <MotionLink
      href={`/projects/${project.slug}`}
      className={cn(
        'group glass glass-spot relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-[2rem] p-7 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8',
        PALETTE_GLOW[project.accentColor]
      )}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <span
        className={cn(
          'pointer-events-none absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full opacity-25 blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-55',
          PALETTE_ORB[project.accentColor]
        )}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {project.status === 'placeholder' && <Badge variant="warning">In progress</Badge>}
          {disclosure && (
            // Lock icon distinguishes this amber pill from the "in progress" one
            // when a project carries both (e.g. the confidential internal tool).
            <Badge variant="warning" className="gap-1">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {disclosure}
            </Badge>
          )}
        </div>
        <span className="glass-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className={cn('h-5 w-5', PALETTE_TEXT[project.accentColor])} aria-hidden="true" />
        </span>
      </div>

      <div className="mt-auto pt-10">
        <h3
          className={cn(
            'font-semibold leading-[1.02] tracking-[-0.035em] text-foreground',
            wide ? 'text-[clamp(2rem,3.6vw,3.25rem)]' : 'text-[clamp(1.75rem,2.6vw,2.25rem)]'
          )}
        >
          {project.title}
        </h3>
        <p className="mt-3 font-serif text-xl italic leading-snug text-muted-foreground">{project.tagline}</p>

        <div
          className={cn(
            'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
            wide ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]'
          )}
        >
          <div className="overflow-hidden">
            <p className={cn('pt-4 text-sm leading-relaxed text-muted-foreground', wide ? 'max-w-2xl' : 'line-clamp-4')}>
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {shownStack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
          {overflow > 0 && (
            <Badge variant="outline" aria-label={`${overflow} more technologies`}>
              +{overflow}
            </Badge>
          )}
        </div>
      </div>
    </MotionLink>
  );
}

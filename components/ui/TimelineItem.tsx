'use client';

import { motion } from 'motion/react';
import type { ExperienceEntry } from '@/types';
import { Badge } from './Badge';

interface TimelineItemProps {
  entry: ExperienceEntry;
  isLast?: boolean;
}

/**
 * A single role in an Experience timeline: dot + connecting line, dates,
 * bullets, stack. Lives under `ui/` (not `sections/`) since Experience is
 * the only current consumer but the shape is a generic primitive.
 */
export function TimelineItem({ entry, isLast }: TimelineItemProps) {
  // Convention from content/experience.ts: equal start/end renders as one value.
  const dateLabel =
    entry.startDate === entry.endDate ? entry.startDate : `${entry.startDate} – ${entry.endDate}`;

  return (
    <motion.div
      className="relative flex gap-5 pb-6 last:pb-0 sm:gap-8"
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col items-center">
        <motion.span
          className="mt-8 h-3.5 w-3.5 shrink-0 rounded-full bg-linear-to-br from-accent to-accent-2 shadow-[0_0_20px_2px_var(--accent)] ring-4 ring-accent/20"
          aria-hidden="true"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.35, delay: 0.15, type: 'spring', stiffness: 300 }}
        />
        {!isLast && (
          <motion.span
            className="mt-2 w-px flex-1 bg-linear-to-b from-accent/60 via-accent-2/30 to-transparent"
            aria-hidden="true"
            style={{ transformOrigin: 'top' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          />
        )}
      </div>

      <div className="glass glass-spot flex-1 rounded-[1.75rem] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">
            {entry.role}
            {entry.company && (
              <span className="font-serif font-normal italic text-muted-foreground"> at {entry.company}</span>
            )}
          </h3>
          <p className="glass-chip shrink-0 rounded-full px-3 py-1 text-xs text-muted-foreground">{dateLabel}</p>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{entry.location}</p>

        <ul className="mt-5 flex list-disc flex-col gap-2.5 pl-5 text-[15px] text-muted-foreground marker:text-accent-2">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="pl-1 leading-relaxed">
              {bullet}
            </li>
          ))}
        </ul>

        {entry.stack && entry.stack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {entry.stack.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset in seconds — pass `index * 0.08` when revealing a list. */
  delay?: number;
  /** Starting offset in px; negative slides in from the left instead of below. */
  y?: number;
  x?: number;
  /** Starting scale (1 = no scale change). Pass e.g. 0.94 for a "pop-in" entrance. */
  scale?: number;
}

/**
 * Scroll-triggered fade + slide-in, used to wrap section headers, grid items,
 * and list rows throughout the site. `viewport={{ once: true }}` means it
 * never replays on scroll-back — a first-impression effect, not a distraction.
 * MotionConfig in app/providers.tsx makes this a no-op under prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 20, x = 0, scale = 1 }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y, x, scale, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

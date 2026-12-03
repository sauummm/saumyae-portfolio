'use client';

import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react';

// Deterministic per-letter tilt (not Math.random) so server and client
// render identical initial styles — no hydration mismatch.
const TILT = [-16, 11, -7, 18, -12, 9, -14, 6, -9];

// Squash-and-stretch landing: fall in stretched + blurred, hit the
// baseline squashed wide, bounce once, settle. `times` places those beats.
const LAND_TIMES = [0, 0.48, 0.72, 1];

interface LandingNameProps {
  first: string;
  last: string;
  /** Hero scroll progress (0 → 1) — the two lines drift apart as it scrolls away. */
  progress: MotionValue<number>;
}

export function LandingName({ first, last, progress }: LandingNameProps) {
  const reduce = useReducedMotion();
  const firstX = useTransform(progress, [0, 1], ['0%', '-14%']);
  const lastX = useTransform(progress, [0, 1], ['0%', '16%']);
  const lastCount = last.length;

  return (
    <h1 className="relative flex select-none flex-col" aria-label={`${first} ${last}`}>
      {/* Line 1 — heavy grotesk, each letter drops from above and lands. */}
      <motion.span
        aria-hidden="true"
        className="block whitespace-nowrap text-[clamp(4.25rem,21vw,15.5rem)] font-black leading-[0.8] tracking-[-0.06em] text-foreground text-3d"
        style={reduce ? undefined : { x: firstX }}
      >
        {first.split('').map((char, i) => (
          // Outer span owns hover; inner owns the landing keyframes. Kept
          // separate so ending a hover never replays the landing sequence.
          <motion.span
            key={`${char}-${i}`}
            className="inline-block cursor-default"
            whileHover={{ y: '-0.12em', rotate: TILT[i] / 3 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}
          >
            <motion.span
              // No `filter` and no `will-change` here: either one keeps each
              // letter on its own compositing layer, which clips the 3D
              // extrusion shadow into a faint box around every glyph.
              className="inline-block origin-bottom"
              initial={{ y: '-140%', rotate: TILT[i], opacity: 0, scaleY: 1.3, scaleX: 0.8 }}
              animate={{
                y: ['-140%', '0%', '-9%', '0%'],
                rotate: [TILT[i], 0, 0, 0],
                opacity: [0, 1, 1, 1],
                scaleY: [1.3, 0.76, 1.07, 1],
                scaleX: [0.8, 1.16, 0.97, 1],
              }}
              transition={{
                duration: 1.15,
                times: LAND_TIMES,
                ease: ['easeIn', 'easeOut', 'easeInOut'],
                delay: 0.2 + i * 0.075,
              }}
            >
              {char}
            </motion.span>
          </motion.span>
        ))}
      </motion.span>

      {/* Line 2 — serif italic, letters rise out of a clipped baseline with a
          skew that straightens as they settle. Each letter takes its own step
          along the brand gradient (a per-letter color, since background-clip
          text doesn't survive transformed children reliably). */}
      <motion.span
        aria-hidden="true"
        className="-mt-[0.06em] block self-end overflow-hidden whitespace-nowrap pr-[0.08em] pb-[0.1em] font-serif text-[clamp(4.5rem,23vw,16.5rem)] italic leading-[0.9] tracking-[-0.02em]"
        style={reduce ? undefined : { x: lastX }}
      >
        {last.split('').map((char, i) => {
          const t = lastCount > 1 ? i / (lastCount - 1) : 0;
          const color =
            t < 0.5
              ? `color-mix(in oklab, var(--accent) ${100 - t * 200}%, var(--accent-2))`
              : `color-mix(in oklab, var(--accent-2) ${200 - t * 200}%, var(--accent-3))`;
          return (
            <motion.span
              key={`${char}-${i}`}
              className="inline-block cursor-default"
              whileHover={{ y: '-0.1em', rotate: -6 }}
              transition={{ type: 'spring', stiffness: 500, damping: 12 }}
            >
              <motion.span
                className="inline-block will-change-transform"
                style={{ color }}
                initial={{ y: '110%', skewX: -18, opacity: 0 }}
                animate={{ y: '0%', skewX: 0, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 140,
                  damping: 13,
                  mass: 0.9,
                  delay: 0.95 + i * 0.07,
                }}
              >
                {char}
              </motion.span>
            </motion.span>
          );
        })}
        <motion.span
          className="inline-block text-foreground"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 1.5 }}
        >
          .
        </motion.span>
      </motion.span>
    </h1>
  );
}

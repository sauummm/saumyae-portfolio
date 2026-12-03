'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/** A hairline of brand gradient across the very top, filling as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * A single line that keeps re-typesetting itself: each phrase blurs up
 * out of view as the next rises in. Phrases are drawn from real work in
 * content/projects.ts and content/services.ts. The visual cycler is
 * aria-hidden; screen readers get the whole list once, in a stable sentence.
 */
export function RoleCycler({ phrases, interval = 2600 }: { phrases: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval);
    return () => window.clearInterval(id);
  }, [phrases.length, interval]);

  return (
    <>
      <span className="sr-only">I build {phrases.join(', ')}.</span>
      <span aria-hidden="true" className="relative block h-[1.15em] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={phrases[index]}
            className="absolute inset-x-0 top-0 block whitespace-nowrap text-gradient-brand"
            initial={{ y: '100%', opacity: 0, filter: 'blur(10px)', rotateX: -60 }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', rotateX: 0 }}
            exit={{ y: '-100%', opacity: 0, filter: 'blur(10px)', rotateX: 60 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {phrases[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

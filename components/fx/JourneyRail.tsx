'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { cn } from '@/lib/utils';
import { useGateOpen } from '@/components/path/PathProvider';

/** The journey, in the order the page tells it: one stop per section. */
const STAGES = [
  { id: 'brief', label: 'Your blueprint, chosen' },
  { id: 'fit', label: 'What it fixes' },
  { id: 'journey', label: 'How it comes to life' },
  { id: 'skills', label: 'What we build with' },
  { id: 'projects', label: 'Built before' },
  { id: 'experience', label: 'Track record' },
  { id: 'education', label: 'Credentials' },
  { id: 'contact', label: 'Your blueprint' },
];

/**
 * The journey's progress down the left edge of the home page: a rail that
 * fills as the page scrolls, with a stop where each section starts, the
 * stops passed filled in, and the current one named. Each stop is a link
 * to its section. Wide screens only: on narrower ones the content needs
 * the margin.
 */
export function JourneyRail() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [marks, setMarks] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const gateOpen = useGateOpen();

  // Where each section starts, as a fraction of the page's scroll.
  useEffect(() => {
    if (pathname !== '/') return;
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setMarks(
        STAGES.map((s, i) => {
          const el = document.getElementById(s.id);
          if (!el || i === 0) return 0;
          const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35;
          return Math.min(1, Math.max(0, top / max));
        })
      );
    };
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [pathname]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    let i = 0;
    marks.forEach((m, k) => {
      if (p + 0.001 >= m) i = k;
    });
    setActive(i);
  });

  if (pathname !== '/' || gateOpen || marks.length === 0) return null;

  return (
    <nav aria-label="The journey" className="fixed left-6 top-1/2 z-30 hidden h-[58vh] -translate-y-1/2 xl:block">
      <div className="absolute inset-y-0 left-[7px] w-px bg-foreground/15" />
      <motion.div
        className="absolute inset-y-0 left-[7px] w-px origin-top bg-foreground/70"
        style={{ scaleY: scrollYProgress }}
      />
      <ol>
        {STAGES.map((s, i) => {
          const reached = i <= active;
          return (
            <li key={s.id} className="absolute left-0" style={{ top: `${marks[i] * 100}%` }}>
              <a
                href={`#${s.id}`}
                aria-current={i === active ? 'step' : undefined}
                className="group -mt-2 flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    'block h-[15px] w-[15px] rounded-full border-[1.5px] transition-[background-color,border-color,transform] duration-300',
                    reached ? 'border-foreground bg-foreground' : 'border-foreground/35 bg-background',
                    i === active && 'scale-125'
                  )}
                />
                <span
                  className={cn(
                    'hidden whitespace-nowrap text-xs transition-opacity duration-300 min-[1400px]:block',
                    i === active ? 'font-semibold text-foreground opacity-100' : 'text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  )}
                >
                  <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span> {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

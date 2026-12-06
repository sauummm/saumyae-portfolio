'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';
import { choosePath, useGateOpen, usePath } from '@/components/path/PathProvider';
import { PATHS, type PathId } from '@/content/paths';

const NAV_ITEMS = [
  { href: '#journey', label: 'Journey' },
  { href: '#skills', label: 'Services' },
  { href: '#projects', label: 'Cases' },
  { href: '#experience', label: 'Investigators' },
  { href: '#education', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
] as const;

/**
 * A floating glass pill, detached from the top edge. It drops in once the
 * hero's name has landed, and tightens (less padding, stronger glass) once
 * the page scrolls. The active section is marked by a small glass "lens"
 * that slides between items via a shared layoutId.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  // Stays away while the first screen asks which blueprint; drops in once one is chosen.
  const ready = !useGateOpen();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40));

  // Highlights whichever section's midpoint is currently in view. Runs once
  // on mount — the section ids are static, so no dependency to re-run on.
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5"
      initial={{ y: -90, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.4 }}
      inert={!ready}
    >
      <div className="w-full max-w-5xl">
        <nav
          className={cn(
            'glass flex items-center justify-between gap-4 rounded-full pl-2 pr-2 transition-[padding] duration-500',
            scrolled ? 'py-1.5' : 'py-2.5'
          )}
        >
          {/* Reuses the skip-link's #main-content target rather than adding a second id for "top". */}
          <Link href="/#main-content" className="group flex items-center gap-2.5 rounded-full pr-2" aria-label={`${site.name} — back to top`}>
            {/* A typeset wordmark: there is no logo, so none is invented. */}
            <span className="pl-3 text-sm font-semibold text-foreground">{site.name}</span>
          </Link>

          <ul className="hidden items-center lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <li key={item.href} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-lens"
                      className="glass-chip absolute inset-0 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  <Link
                    href={`/${item.href}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground',
                      isActive && 'text-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <PathSwitch />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'menu'}
                  initial={{ opacity: 0, rotate: open ? -90 : 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: open ? 90 : -90 }}
                  transition={{ duration: 0.15 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, scale: 0.96, filter: 'blur(8px)' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass mt-2 origin-top overflow-hidden rounded-3xl lg:hidden"
            >
              <ul className="flex flex-col p-2">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={`/${item.href}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-2xl px-4 py-3 text-2xl font-semibold tracking-tight text-muted-foreground hover:bg-foreground/10 hover:text-foreground',
                        activeId === item.href.slice(1) && 'text-foreground'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

const SWITCH: { id: PathId; label: string; short: string }[] = [
  { id: 'software', label: 'Websites', short: 'Web' },
  { id: 'agentic', label: 'AI workflows', short: 'AI' },
];

/** Websites or AI workflows: which blueprint the page is showing. The whole page follows it. */
function PathSwitch() {
  const path = usePath() ?? 'software';
  return (
    <div role="group" aria-label="Which Clueprint" className="mr-1 flex rounded-full bg-foreground/10 p-0.5">
      {SWITCH.map((item) => {
        const on = path === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={on}
            aria-label={PATHS[item.id].name}
            onClick={() => choosePath(item.id)}
            className={cn(
              'relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'text-[var(--ink-fg)]' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {on && (
              <motion.span
                layoutId="path-lens"
                className="glass-ink absolute inset-0 rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                aria-hidden="true"
              />
            )}
            <span className="relative sm:hidden">{item.short}</span>
            <span className="relative hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

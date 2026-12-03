'use client';

import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Dark-first, no system-preference override (deliberate — the glass
 * material and aurora backdrop are designed to glow against the night;
 * light mode is a fully supported frosted-pastel alternative via the toggle).
 * next-themes injects its own blocking inline script to avoid a flash of
 * the wrong theme on load; pair with `<html suppressHydrationWarning>`.
 *
 * `MotionConfig reducedMotion="user"` makes every motion.* component in the
 * tree honor prefers-reduced-motion automatically (animations still run
 * their end-state instantly, just skip the transition) — one global switch
 * instead of checking `useReducedMotion()` in each animated component.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}

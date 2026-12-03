'use client';

import { useEffect } from 'react';

/**
 * One passive pointermove listener for the whole page, instead of one per
 * card. Writes:
 *   --cx / --cy on <html>      → the Aurora's trailing light
 *   --mx / --my on the nearest  → that card's glass spotlight
 *   `.glass-spot` under the pointer
 * Updates are batched to one per animation frame. Renders nothing.
 */
export function PointerTracker() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const root = document.documentElement;
    let frame = 0;
    let last: PointerEvent | null = null;

    const flush = () => {
      frame = 0;
      if (!last) return;
      const { clientX, clientY, target } = last;
      root.style.setProperty('--cx', `${clientX}px`);
      root.style.setProperty('--cy', `${clientY}px`);

      const card = target instanceof Element ? target.closest<HTMLElement>('.glass-spot') : null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${clientX - rect.left}px`);
        card.style.setProperty('--my', `${clientY - rect.top}px`);
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

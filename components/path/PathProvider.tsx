'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { PATHS, type PathId } from '@/content/paths';

/**
 * Which blueprint the visitor came for: websites & apps, or AI workflows.
 * Chosen on the split first screen, switchable from the hero's edge and the
 * navbar at any time. Kept in memory only: it survives client-side
 * navigation (to a project and back), and every reload asks again.
 *
 * The chosen path's sheet goes on <html> (paper or cobalt; see globals.css),
 * so the whole page takes its colours. Before a choice, the page is paper.
 */

let current: PathId | null = null;
const listeners = new Set<() => void>();

const read = () => current;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function choosePath(next: PathId) {
  if (current === next) return;
  current = next;
  listeners.forEach((l) => l());
}

/** The chosen path, or null before a choice (and always null on the server). */
export function usePath(): PathId | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

/** The content to show: the chosen path's, or websites & apps before a choice. */
export function usePathContent() {
  return PATHS[usePath() ?? 'software'];
}

/** True while the split screen is waiting for a choice: the page is locked and the navbar stays away. */
export function useGateOpen() {
  const path = usePath();
  return usePathname() === '/' && path === null;
}

/** Puts the chosen path's sheet on <html>. */
export function PathSheet() {
  const path = usePath();
  useEffect(() => {
    document.documentElement.classList.toggle('sheet-cobalt', path === 'agentic');
  }, [path]);
  return null;
}

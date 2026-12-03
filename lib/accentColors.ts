import type { PaletteColor } from '@/types';

// Literal strings (not interpolated) so Tailwind's JIT can find them — shared
// by ProjectCard and ServiceCard so each item's hover accent stays in one place.

/** Glass edge tint on hover. */
export const PALETTE_GLOW: Record<PaletteColor, string> = {
  blue: 'group-hover:border-palette-blue/50 group-focus-visible:border-palette-blue/50',
  emerald: 'group-hover:border-palette-emerald/50 group-focus-visible:border-palette-emerald/50',
  amber: 'group-hover:border-palette-amber/50 group-focus-visible:border-palette-amber/50',
  rose: 'group-hover:border-palette-rose/50 group-focus-visible:border-palette-rose/50',
};

/** A soft pool of colored light that sits *under* the glass and swells on hover. */
export const PALETTE_ORB: Record<PaletteColor, string> = {
  blue: 'bg-palette-blue',
  emerald: 'bg-palette-emerald',
  amber: 'bg-palette-amber',
  rose: 'bg-palette-rose',
};

export const PALETTE_TEXT: Record<PaletteColor, string> = {
  blue: 'text-palette-blue',
  emerald: 'text-palette-emerald',
  amber: 'text-palette-amber',
  rose: 'text-palette-rose',
};

export const PALETTE_SOLID_BG: Record<PaletteColor, string> = {
  blue: 'bg-palette-blue shadow-[0_10px_30px_-6px_var(--palette-blue)]',
  emerald: 'bg-palette-emerald shadow-[0_10px_30px_-6px_var(--palette-emerald)]',
  amber: 'bg-palette-amber shadow-[0_10px_30px_-6px_var(--palette-amber)]',
  rose: 'bg-palette-rose shadow-[0_10px_30px_-6px_var(--palette-rose)]',
};

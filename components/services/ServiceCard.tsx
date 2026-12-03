'use client';

import { useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { Plus, Layers, BrainCircuit, Cloud, Camera, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PALETTE_GLOW, PALETTE_ORB, PALETTE_SOLID_BG } from '@/lib/accentColors';
import { cn } from '@/lib/utils';
import type { Service } from '@/types';

// Resolved here (not passed in from Skills.tsx, a Server Component) because
// a lucide-react icon is a function reference — not serializable across the
// server/client boundary as a prop.
const ICON_MAP: Record<Service['icon'], LucideIcon> = {
  layers: Layers,
  'brain-circuit': BrainCircuit,
  cloud: Cloud,
  camera: Camera,
};

interface ServiceCardProps {
  service: Service;
}

/**
 * A glass tile that unfolds. At rest: icon and title.
 * On hover / keyboard focus / tap, the description and tags expand in
 * beneath the title (a grid-rows 0fr → 1fr transition, so the height
 * animates to the content's natural size) and the title rides up with it.
 *
 * Hover alone would leave touch users stuck, so `open` is also a pinned
 * toggle (click / Enter / Space), exposed via aria-expanded.
 * (Glass + backdrop-filter doesn't survive 3D transforms reliably, which is
 * why this unfolds instead of flipping like the old design.)
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const [open, setOpen] = useState(false);
  const Icon = ICON_MAP[service.icon];

  const toggle = () => setOpen((prev) => !prev);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      data-open={open}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      className={cn(
        'group glass glass-spot relative flex h-full min-h-[22rem] cursor-pointer flex-col overflow-hidden rounded-[1.75rem] p-6 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        PALETTE_GLOW[service.accentColor]
      )}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Colored light pooled under the glass. */}
      <span
        className={cn(
          'pointer-events-none absolute -right-16 -top-16 -z-10 h-44 w-44 rounded-full opacity-30 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-60 group-data-[open=true]:scale-150 group-data-[open=true]:opacity-60',
          PALETTE_ORB[service.accentColor]
        )}
        aria-hidden="true"
      />

      <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl text-white', PALETTE_SOLID_BG[service.accentColor])}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>

      <div className="mt-auto">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">{service.title}</h3>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] group-data-[open=true]:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Plus
            className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45 group-data-[open=true]:rotate-45"
            aria-hidden="true"
          />
          Details
        </p>
      </div>
    </motion.div>
  );
}

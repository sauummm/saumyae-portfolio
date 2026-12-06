'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import type { Service } from '@/types';

/**
 * A typographic index of services, adapted from 21st.dev's "Index List Image
 * Gallery" (https://21st.dev/@kedhareswer/components/index-list-carousel):
 * big titles in one column; hover, focus or tap a title and its row opens to
 * show what it covers. Taken from it: the structure and the open-on-hover
 * row. Left out: the numbers, the separating lines, the photos and the
 * autoplay. Before the script runs every row is open, so nothing is hidden
 * without it.
 */
export function ServiceIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  // Collapse the other rows only once the page can open them again.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setReady(true), []);

  return (
    <ul className="flex flex-col gap-2" data-ready={ready}>
      {services.map((service, i) => {
        const open = !ready || i === active;
        return (
          <li key={service.title} className={cn('relative', ready && open && 'glass-scope')}>
            {/* A glass lens slides to whichever row is open. */}
            {ready && open && (
              <motion.span
                layoutId="service-lens"
                className="glass absolute inset-0 rounded-[1.75rem]"
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                aria-hidden="true"
              />
            )}
            <button
              type="button"
              aria-expanded={open}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group relative w-full cursor-pointer rounded-[1.75rem] px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-7 sm:py-5"
            >
              <span
                className={cn(
                  'block text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.05] transition-[color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  open ? 'translate-x-0 text-foreground' : 'text-foreground/35 group-hover:text-foreground/60'
                )}
              >
                {service.title}
              </span>
              <span
                className={cn(
                  'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                )}
              >
                <span className="overflow-hidden">
                  <span className="block max-w-xl pt-3 text-base leading-relaxed text-muted-foreground text-pretty">
                    {service.description}
                  </span>
                  <span className="flex flex-wrap gap-1.5 pt-4 pb-1">
                    {service.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

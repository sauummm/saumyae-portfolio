import { Fragment } from 'react';
import { cn } from '@/lib/utils';

/**
 * An endless, slightly tilted glass ribbon of words. The list is rendered
 * twice back to back and the track slides by exactly -50%, so the loop
 * seam is invisible. Alternating items switch to the serif italic face to
 * give the ribbon rhythm. Pauses on hover; frozen under reduced motion.
 */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <span
            className={cn(
              'whitespace-nowrap px-6 text-2xl tracking-tight sm:text-4xl',
              i % 2 === 0 ? 'font-semibold text-foreground' : 'font-serif italic text-muted-foreground'
            )}
          >
            {item}
          </span>
          <span className="text-xl text-accent-2 sm:text-2xl" aria-hidden="true">
            ✦
          </span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className={cn('glass overflow-hidden py-5 sm:py-6', className)}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

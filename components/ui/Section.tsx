import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'id' | 'title'> {
  id: string;
  /** Headline. Wrap words in *asterisks* for the serif italic gradient accent. */
  title?: string;
  description?: string;
  containerClassName?: string;
  children: ReactNode;
}

/**
 * A chapter of the page. Transparent by design — the blueprint sheet behind
 * the page shows through, and the glass cards inside a section are what
 * catch it. The header is a large headline typeset word by word
 * (RevealText), with an optional description under it.
 *
 * `scroll-mt-28` offsets anchor jumps so the floating navbar doesn't cover
 * the heading.
 */
export function Section({
  id,
  title,
  description,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section id={id} className={cn('relative scroll-mt-28 py-20 sm:py-32', className)} {...props}>
      <Container className={containerClassName}>
        {(title || description) && <SectionHeader title={title} description={description} />}
        {children}
      </Container>
    </section>
  );
}

export function SectionHeader({
  title,
  description,
  className,
}: Pick<SectionProps, 'title' | 'description'> & { className?: string }) {
  return (
    <div className={cn('mb-12 sm:mb-16', className)}>
      {title && (
        <RevealText
          text={title}
          className="max-w-4xl text-[clamp(2.6rem,6.5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
        />
      )}
      {description && (
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

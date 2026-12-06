import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'outline' | 'accent' | 'warning';

const variantStyles: Record<BadgeVariant, string> = {
  default: 'glass-chip text-muted-foreground',
  outline: 'glass-chip text-foreground/85',
  accent: 'bg-accent text-accent-foreground',
  // Used for "Case study in progress" / "Confidential" disclosure badges.
  // Inverted, so it reads as a notice without a second colour.
  warning: 'bg-foreground text-background',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

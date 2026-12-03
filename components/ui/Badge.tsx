import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'outline' | 'accent' | 'warning';

const variantStyles: Record<BadgeVariant, string> = {
  default: 'glass-chip text-muted-foreground hover:text-foreground',
  outline: 'glass-chip text-foreground/85 hover:border-accent/50 hover:text-foreground',
  accent: 'bg-linear-to-r from-accent to-accent-2 text-accent-foreground',
  // Used for "Case study in progress" / "Confidential" disclosure badges.
  warning: 'bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300',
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

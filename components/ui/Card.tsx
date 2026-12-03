'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  hover?: boolean;
}

export function Card({ hover = true, className, children, ...props }: CardProps) {
  return (
    <motion.div
      className={cn(
        'glass glass-spot rounded-3xl p-6 sm:p-7 transition-[border-color,box-shadow] duration-300',
        hover && 'hover:border-accent/40',
        className
      )}
      {...(hover ? { whileHover: { y: -6, scale: 1.01 }, transition: { type: 'spring', stiffness: 300, damping: 22 } } : {})}
      {...props}
    >
      {children}
    </motion.div>
  );
}

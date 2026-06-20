import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils/cn';

const cardVariants = cva('rounded-3xl transition-all duration-500 ease-premium', {
  variants: {
    variant: {
      solid: 'bg-white shadow-card',
      bordered: 'bg-white border border-primary/10',
      cream: 'bg-cream border border-gold/15',
      glass: 'glass ring-1 ring-white/40 shadow-card',
      gradient: 'bg-brand-gradient text-white shadow-premium',
    },
    interactive: {
      true: 'hover:-translate-y-1.5 hover:shadow-card-hover',
    },
    padding: {
      none: '',
      sm: 'p-5',
      md: 'p-6 sm:p-7',
      lg: 'p-8 sm:p-10',
    },
  },
  defaultVariants: {
    variant: 'solid',
    padding: 'md',
  },
});

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, interactive, padding, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, interactive, padding }), className)}
        {...props}
      />
    );
  },
);

Card.displayName = 'Card';

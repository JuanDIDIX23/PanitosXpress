import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-display font-semibold leading-none tracking-wide',
  {
    variants: {
      variant: {
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary/10 text-secondary',
        gold: 'bg-gold/15 text-gold-700',
        neutral: 'bg-ink/5 text-ink-soft',
        outline: 'border border-primary/20 text-primary',
        glass: 'glass text-primary ring-1 ring-white/40',
      },
      size: {
        sm: 'px-2.5 py-1 text-[0.7rem]',
        md: 'px-3.5 py-1.5 text-xs',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}

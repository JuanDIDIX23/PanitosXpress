import { cva } from 'class-variance-authority';

/**
 * Variantes del botón (separadas del componente para mantener Fast Refresh
 * limpio y poder reutilizar los estilos en enlaces u otros elementos).
 */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold leading-none transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-60 select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-white shadow-card hover:bg-primary-700 hover:shadow-card-hover hover:-translate-y-0.5 focus-visible:ring-primary',
        secondary:
          'bg-secondary text-white shadow-card hover:bg-secondary-600 hover:shadow-card-hover hover:-translate-y-0.5 focus-visible:ring-secondary',
        gold: 'bg-gold-gradient text-primary-900 shadow-glow hover:-translate-y-0.5 focus-visible:ring-gold',
        outline:
          'border-2 border-primary/20 bg-white text-primary hover:border-primary hover:bg-primary/5 focus-visible:ring-primary',
        ghost: 'text-primary hover:bg-primary/5 focus-visible:ring-primary',
        white:
          'bg-white text-primary shadow-card hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:ring-white/70',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-9 text-base',
        icon: 'h-11 w-11',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

import { cn } from '@/shared/utils/cn';

export interface LogoProps {
  /** Esquema de color según el fondo. */
  variant?: 'dark' | 'light';
  /** Muestra el isotipo (marca gráfica) junto al texto. */
  showMark?: boolean;
  className?: string;
}

/**
 * Logo tipográfico TEMPORAL de PANITOS XPRESS.
 *
 * 🔁 Para reemplazar por el logo oficial: sustituye el bloque de marca/texto
 * por un `<img src="/logo.svg" />` o un componente SVG. La estructura y los
 * tamaños se mantienen para no afectar navbar ni footer.
 */
export function Logo({ variant = 'dark', showMark = true, className }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)} aria-label="PANITOS XPRESS">
      {showMark && (
        <span
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-xl font-display text-lg font-extrabold shadow-soft',
            isLight ? 'bg-white text-primary' : 'bg-brand-gradient text-white',
          )}
          aria-hidden="true"
        >
          P
          <span className="-ml-0.5 mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-lg font-extrabold tracking-tight',
            isLight ? 'text-white' : 'text-primary-900',
          )}
        >
          PANITOS
        </span>
        <span
          className={cn(
            'font-display text-[0.65rem] font-bold uppercase tracking-[0.42em]',
            isLight ? 'text-gold' : 'text-secondary',
          )}
        >
          Xpress
        </span>
      </span>
    </span>
  );
}

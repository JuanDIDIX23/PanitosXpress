import type { LucideIcon } from 'lucide-react';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export interface ImagePlaceholderProps {
  /** Ícono representativo del contenido futuro. */
  icon?: LucideIcon;
  label?: string;
  className?: string;
  /** Paleta del placeholder. */
  tone?: 'primary' | 'gold' | 'cream' | 'neutral';
}

/**
 * Placeholder elegante para imágenes pendientes.
 * Diseñado para reemplazarse fácilmente por `<img>` reales sin romper el layout.
 */
export function ImagePlaceholder({
  icon: Icon = ImageIcon,
  label,
  className,
  tone = 'primary',
}: ImagePlaceholderProps) {
  const tones = {
    primary: 'from-primary-100 to-primary-200/60 text-primary-600',
    gold: 'from-gold-100 to-gold-200/60 text-gold-700',
    cream: 'from-cream-200 to-gold-100/50 text-gold-700',
    neutral: 'from-ink/5 to-ink/10 text-ink-soft',
  }[tone];

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
        tones,
        className,
      )}
      role="img"
      aria-label={label ?? 'Imagen pendiente'}
    >
      {/* Brillo sutil tipo "shimmer" para dar sensación premium. */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="h-9 w-9 opacity-70" aria-hidden="true" strokeWidth={1.5} />
        {label && (
          <span className="font-display text-xs font-medium uppercase tracking-wide opacity-70">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/shared/constants/motion';
import { cn } from '@/shared/utils/cn';

export interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  /** Aplica estilo claro para fondos oscuros. */
  invert?: boolean;
  className?: string;
}

/**
 * Encabezado de sección reutilizable: etiqueta (eyebrow), título y descripción,
 * con animación escalonada al entrar en viewport.
 */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
  invert = false,
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={cn(
            'font-display text-sm font-semibold uppercase tracking-[0.18em]',
            invert ? 'text-gold' : 'text-secondary',
          )}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={cn(
          'text-display-sm font-bold',
          invert ? 'text-white' : 'text-primary-900',
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            'text-base leading-relaxed sm:text-lg',
            invert ? 'text-white/80' : 'text-ink-soft',
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

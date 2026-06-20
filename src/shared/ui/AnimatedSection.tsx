import type { ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/shared/constants/motion';

type SupportedTag = 'div' | 'section' | 'article' | 'ul' | 'header' | 'span';

// Referencias estables de motion (el proxy `motion.x` se memoiza internamente),
// evitando recrear el componente en cada render.
const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  ul: motion.ul,
  header: motion.header,
  span: motion.span,
} as const;

export interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  /** Variantes a usar; por defecto un fade hacia arriba. */
  variants?: Variants;
  /** Retraso inicial (segundos). */
  delay?: number;
  as?: SupportedTag;
  id?: string;
}

/**
 * Envoltorio de revelado al hacer scroll (scroll-reveal).
 * Respeta `prefers-reduced-motion`: si está activo, renderiza sin animación.
 */
export function AnimatedSection({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = 'div',
  id,
}: AnimatedSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = MOTION_TAGS[as];

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag id={id} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

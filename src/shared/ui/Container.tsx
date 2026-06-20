import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: 'default' | 'narrow' | 'wide';
}

/**
 * Contenedor con ancho máximo responsivo y padding consistente.
 * Centraliza el "gutter" del sitio para alineación uniforme entre secciones.
 */
export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ as: Tag = 'div', size = 'default', className, children, ...props }, ref) => {
    const maxWidth = {
      narrow: 'max-w-3xl',
      default: 'max-w-7xl',
      wide: 'max-w-[88rem]',
    }[size];

    return (
      <Tag
        ref={ref}
        className={cn('mx-auto w-full px-5 sm:px-6 lg:px-8', maxWidth, className)}
        {...props}
      >
        {children}
      </Tag>
    );
  },
);

Container.displayName = 'Container';

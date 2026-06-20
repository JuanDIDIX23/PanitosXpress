import { useEffect } from 'react';

/**
 * Bloquea el scroll del body mientras `locked` sea `true`.
 * Se usa al abrir el menú móvil a pantalla completa y los modales.
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}

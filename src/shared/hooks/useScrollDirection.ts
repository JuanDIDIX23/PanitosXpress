import { useEffect, useState } from 'react';

export interface ScrollState {
  /** Dirección actual del scroll vertical. */
  direction: 'up' | 'down';
  /** `true` cuando la página se ha desplazado más allá del umbral indicado. */
  scrolled: boolean;
  /** `true` cuando el usuario está prácticamente en el tope de la página. */
  atTop: boolean;
}

/**
 * Detecta la dirección del scroll para implementar la navbar que se oculta al
 * bajar y reaparece al subir, además del cambio a glassmorphism tras el scroll.
 * Usa `requestAnimationFrame` para no bloquear el hilo principal.
 */
export function useScrollDirection(threshold = 12): ScrollState {
  const [state, setState] = useState<ScrollState>({
    direction: 'up',
    scrolled: false,
    atTop: true,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastY;

      // Ignora micro-movimientos para evitar parpadeos.
      if (Math.abs(diff) >= threshold) {
        setState({
          direction: diff > 0 && currentY > 80 ? 'down' : 'up',
          scrolled: currentY > 24,
          atTop: currentY < 8,
        });
        lastY = currentY;
      } else {
        setState((prev) => ({
          ...prev,
          scrolled: currentY > 24,
          atTop: currentY < 8,
        }));
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}

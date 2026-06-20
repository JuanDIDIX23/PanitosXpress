import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { AboutStat } from '../data';

export interface StatCounterProps {
  stat: AboutStat;
}

/**
 * Contador animado que cuenta hacia arriba al entrar en viewport.
 * Respeta `prefers-reduced-motion` mostrando el valor final de inmediato.
 */
export function StatCounter({ stat }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(reduceMotion ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) {
      if (reduceMotion) setCount(stat.value);
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Easing suave (easeOutCubic).
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, stat.value]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <span className="font-display text-4xl font-extrabold text-primary sm:text-5xl">
        {stat.prefix}
        {count.toLocaleString('es-CO')}
        {stat.suffix}
      </span>
      <span className="mt-1 text-sm text-ink-soft">{stat.label}</span>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { usePageMeta } from '@/shared/hooks';
import { Container } from '@/shared/ui';

export default function NotFoundPage() {
  usePageMeta({ title: 'Página no encontrada' });

  return (
    <section className="flex min-h-[80vh] items-center bg-cream pt-16">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-7xl font-extrabold text-gradient sm:text-8xl">404</p>
        <h1 className="text-display-sm font-bold text-primary-900">Esta página se nos horneó de más</h1>
        <p className="max-w-md text-ink-soft">
          No encontramos lo que buscas, pero el sabor de PANITOS sigue intacto. Volvamos al inicio.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-base font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-700"
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          Ir al inicio
        </Link>
      </Container>
    </section>
  );
}

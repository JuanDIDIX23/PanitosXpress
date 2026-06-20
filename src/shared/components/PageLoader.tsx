import { Loader2 } from 'lucide-react';

/** Indicador de carga para rutas con lazy loading. */
export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}

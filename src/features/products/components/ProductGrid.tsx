import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { staggerContainer } from '@/shared/constants/motion';
import { ProductCard } from './ProductCard';
import type { Product } from '../types';

export interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  /** Acción para limpiar filtros desde el estado vacío. */
  onReset?: () => void;
}

/** Esqueleto de carga con la misma estructura que las tarjetas reales. */
function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card"
        >
          <div className="aspect-[4/3] animate-pulse bg-primary/5" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-primary/10" />
            <div className="h-3 w-full animate-pulse rounded-full bg-primary/5" />
            <div className="h-9 w-full animate-pulse rounded-full bg-primary/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Estado vacío elegante cuando ningún producto coincide con la búsqueda. */
function EmptyState({ onReset }: { onReset?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-primary/20 bg-cream/50 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/5 text-primary">
        <SearchX className="h-8 w-8" aria-hidden="true" strokeWidth={1.5} />
      </div>
      <div className="space-y-1">
        <p className="font-display text-lg font-bold text-primary-900">
          No encontramos productos
        </p>
        <p className="max-w-sm text-sm text-ink-soft">
          Ajusta la búsqueda o el filtro de categoría. ¿Buscas algo especial? Escríbenos y lo
          preparamos para tu negocio.
        </p>
      </div>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="font-display text-sm font-semibold text-secondary underline-offset-4 hover:underline"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}

export function ProductGrid({ products, isLoading, onReset }: ProductGridProps) {
  if (isLoading) return <GridSkeleton />;
  if (products.length === 0) return <EmptyState onReset={onReset} />;

  return (
    <motion.div
      key={products.map((p) => p.id).join('-')}
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
}

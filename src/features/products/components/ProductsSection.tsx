import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Container, SectionTitle, Badge } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';
import { useProducts } from '../hooks/useProducts';
import { PRODUCT_CATEGORIES, type ProductCategory } from '../types';
import { ProductGrid } from './ProductGrid';

type Filter = ProductCategory | 'Todos';

const FILTERS: Filter[] = ['Todos', ...PRODUCT_CATEGORIES];

/**
 * Sección de catálogo: búsqueda en vivo, filtros por categoría, grid animado y
 * estados de carga/vacío. Obtiene los datos vía `useProducts` (TanStack Query).
 */
export function ProductsSection() {
  const { data: products = [], isLoading } = useProducts();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('Todos');

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = filter === 'Todos' || product.category === filter;
      const matchesQuery =
        normalizedQuery === '' ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [products, query, filter]);

  const resetFilters = () => {
    setQuery('');
    setFilter('Todos');
  };

  return (
    <section id="productos" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Nuestro catálogo"
          title="Productos frescos, horneados cada día"
          description="Una línea completa pensada para el hogar y para tu negocio. Calidad constante, sabor de tradición y la frescura que tus clientes esperan."
        />

        {/* Controles de búsqueda y filtros */}
        <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-5">
          <div className="relative mx-auto w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar productos…"
              aria-label="Buscar productos"
              className="h-12 w-full rounded-full border border-primary/15 bg-white pl-12 pr-4 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filtrar por categoría">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-full px-4 py-2 font-display text-sm font-semibold transition-all duration-300',
                    active
                      ? 'bg-primary text-white shadow-card'
                      : 'bg-primary/5 text-primary hover:bg-primary/10',
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center">
          <Badge variant="neutral" size="sm">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </Badge>
        </div>

        <div className="mt-8">
          <ProductGrid products={filtered} isLoading={isLoading} onReset={resetFilters} />
        </div>
      </Container>
    </section>
  );
}

import { useQuery } from '@tanstack/react-query';
import { productsService } from '../services/productsService';

export const productKeys = {
  all: ['products'] as const,
};

/**
 * Obtiene el catálogo de productos vía TanStack Query.
 * Listo para conmutar a Supabase sin cambios en los componentes.
 */
export function useProducts() {
  return useQuery({
    queryKey: productKeys.all,
    queryFn: () => productsService.getProducts(),
  });
}

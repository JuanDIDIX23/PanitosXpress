import { PRODUCTS } from '../data';
import type { Product } from '../types';

/**
 * Servicio de catálogo.
 *
 * Hoy devuelve el catálogo seed local. Cuando los productos se gestionen en
 * Supabase, basta con reemplazar la implementación de `getProducts` por una
 * consulta a la tabla `products`; la firma y los tipos no cambian, por lo que
 * la UI y los hooks permanecen intactos.
 */
export const productsService = {
  async getProducts(): Promise<Product[]> {
    // Simula la latencia mínima de red para una transición de carga realista.
    return Promise.resolve(PRODUCTS);
  },
};

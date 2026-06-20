import { QueryClient } from '@tanstack/react-query';

/**
 * Cliente único de TanStack Query para todo el estado del servidor.
 * Configuración conservadora pensada para un sitio institucional con
 * datos que cambian poco (catálogo, contenido).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      gcTime: 1000 * 60 * 30, // 30 minutos
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

import type { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { ErrorBoundary } from './ErrorBoundary';

/**
 * Proveedores globales de la aplicación.
 * Centralizar aquí facilita incorporar nuevos contextos en el futuro
 * (auth, theme, Zustand store, etc.) sin tocar el resto de la app.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ErrorBoundary>
  );
}

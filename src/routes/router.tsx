import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';

/**
 * Definición de rutas con lazy loading (code splitting por página).
 *
 * Rutas futuras ya contempladas en la arquitectura (Fases 2–5):
 *   /auth · /distribuidores · /admin · /pedidos · /perfil
 * Bastará con agregar nuevas entradas `children` apuntando a sus páginas lazy.
 */
const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const CoveragePage = lazy(() => import('./pages/CoveragePage'));
const BusinessPage = lazy(() => import('./pages/BusinessPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'productos', element: <ProductsPage /> },
      { path: 'cobertura', element: <CoveragePage /> },
      { path: 'negocios', element: <BusinessPage /> },
      { path: 'nosotros', element: <AboutPage /> },
      { path: 'contacto', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

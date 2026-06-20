import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, Footer, WhatsAppButton, ScrollToTop } from '@/shared/components';
import { PageLoader } from '@/shared/components/PageLoader';

/**
 * Layout raíz: navbar fija, contenido enrutado y footer.
 * El `Suspense` envuelve las rutas con lazy loading.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollToTop />
      <Navbar />
      <main id="contenido" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

import { usePageMeta } from '@/shared/hooks';
import { SITE } from '@/shared/constants/site';
import { ProductsSection } from '@/features/products';
import { CoverageSection } from '@/features/coverage';
import { BusinessSection } from '@/features/business';
import { AboutSection } from '@/features/about';
import { TestimonialsSection } from '@/features/testimonials';
import { ContactSection } from '@/features/contact';
import { Hero } from './Hero';

/**
 * Página de inicio: experiencia de una sola página que reúne todas las
 * secciones en el orden de la navegación. Cada sección conserva su `id` para
 * la navegación con anclas y rutas dedicadas.
 */
export function HomePage() {
  usePageMeta({
    title: 'Inicio',
    description: SITE.description,
  });

  return (
    <>
      <Hero />
      <ProductsSection />
      <CoverageSection />
      <BusinessSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}

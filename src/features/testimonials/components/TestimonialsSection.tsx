import { Container, SectionTitle } from '@/shared/ui';
import { AnimatedSection } from '@/shared/ui';
import { TestimonialsCarousel } from './TestimonialsCarousel';

/** Sección de testimonios con carrusel elegante. */
export function TestimonialsSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Lo que dicen de nosotros"
          title="Aliados que confían en PANITOS"
          description="Tiendas, supermercados, cafeterías y distribuidores que crecen con nosotros cada día."
        />
        <AnimatedSection className="mt-14">
          <TestimonialsCarousel />
        </AnimatedSection>
      </Container>
    </section>
  );
}

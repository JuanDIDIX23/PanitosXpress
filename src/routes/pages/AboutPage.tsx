import { usePageMeta } from '@/shared/hooks';
import { AboutSection } from '@/features/about';
import { TestimonialsSection } from '@/features/testimonials';

export default function AboutPage() {
  usePageMeta({
    title: 'Nosotros',
    description:
      'Conoce la historia de PANITOS XPRESS: una empresa familiar tolimense con tradición, calidad y visión de crecimiento nacional.',
  });

  return (
    <div className="pt-16">
      <AboutSection />
      <TestimonialsSection />
    </div>
  );
}

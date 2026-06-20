import { usePageMeta } from '@/shared/hooks';
import { BusinessSection } from '@/features/business';

export default function BusinessPage() {
  usePageMeta({
    title: 'Negocios',
    description:
      'Vende los productos de PANITOS XPRESS en tu negocio: entregas programadas, precios especiales y atención comercial personalizada.',
  });

  return (
    <div className="pt-16">
      <BusinessSection />
    </div>
  );
}

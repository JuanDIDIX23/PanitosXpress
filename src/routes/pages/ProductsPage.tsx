import { usePageMeta } from '@/shared/hooks';
import { ProductsSection } from '@/features/products';

export default function ProductsPage() {
  usePageMeta({
    title: 'Productos',
    description:
      'Catálogo de PANITOS XPRESS: panes, pastelería, galletería y tostados frescos cada día para tu hogar y tu negocio.',
  });

  return (
    <div className="pt-16">
      <ProductsSection />
    </div>
  );
}

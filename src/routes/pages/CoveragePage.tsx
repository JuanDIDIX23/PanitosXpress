import { usePageMeta } from '@/shared/hooks';
import { CoverageSection } from '@/features/coverage';

export default function CoveragePage() {
  usePageMeta({
    title: 'Cobertura',
    description:
      'Cobertura de PANITOS XPRESS en Ibagué, Espinal, Icononzo y Fusagasugá, con logística propia y entregas frescas.',
  });

  return (
    <div className="pt-16">
      <CoverageSection />
    </div>
  );
}

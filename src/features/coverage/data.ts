export interface CoverageCity {
  name: string;
  department: string;
  description: string;
  /** Posición relativa (%) sobre el mapa estilizado. */
  position: { top: string; left: string };
  isHub?: boolean;
}

/**
 * Municipios con cobertura actual de PANITOS XPRESS.
 * Las posiciones son aproximadas para el mapa estilizado (no geográficas reales).
 */
export const COVERAGE_CITIES: CoverageCity[] = [
  {
    name: 'Ibagué',
    department: 'Tolima',
    description: 'Sede principal y centro de producción. Distribución diaria a toda la ciudad.',
    position: { top: '46%', left: '38%' },
    isHub: true,
  },
  {
    name: 'Espinal',
    department: 'Tolima',
    description: 'Entregas frecuentes a tiendas, panaderías y puntos de venta aliados.',
    position: { top: '62%', left: '52%' },
  },
  {
    name: 'Icononzo',
    department: 'Tolima',
    description: 'Cobertura constante que conecta el oriente del Tolima con producto fresco.',
    position: { top: '70%', left: '66%' },
  },
  {
    name: 'Fusagasugá',
    department: 'Cundinamarca',
    description: 'Expansión hacia Cundinamarca, llevando frescura más allá del Tolima.',
    position: { top: '52%', left: '78%' },
  },
];

export const COVERAGE_STATS = [
  { value: '4', label: 'Municipios atendidos' },
  { value: '6', label: 'Días de entrega por semana' },
  { value: '100%', label: 'Producto fresco en ruta' },
] as const;

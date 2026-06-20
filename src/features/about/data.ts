export interface Milestone {
  year: string;
  title: string;
  description: string;
}

/** Hitos de la historia de PANITOS XPRESS (contenido editable de ejemplo). */
export const MILESTONES: Milestone[] = [
  {
    year: '2009',
    title: 'Nace un sueño familiar',
    description:
      'Con un horno, una receta de familia y mucho esfuerzo, comienza la historia de PANITOS XPRESS en el Tolima.',
  },
  {
    year: '2014',
    title: 'Crecemos con el barrio',
    description:
      'La calidad y el sabor nos abren las puertas de tiendas y panaderías locales. La demanda no para de crecer.',
  },
  {
    year: '2018',
    title: 'Distribución propia',
    description:
      'Montamos nuestras primeras rutas de reparto para garantizar producto fresco y entregas puntuales cada día.',
  },
  {
    year: '2021',
    title: 'Más municipios, misma frescura',
    description:
      'Ampliamos la cobertura a Espinal, Icononzo y Fusagasugá, conectando el centro de Colombia con cada mesa.',
  },
  {
    year: 'Hoy',
    title: 'Listos para la expansión nacional',
    description:
      'Consolidamos una operación moderna y confiable, con la mira puesta en seguir creciendo por toda Colombia.',
  },
];

export interface AboutStat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

/** Estadísticas visuales (valores de ejemplo, fáciles de actualizar). */
export const ABOUT_STATS: AboutStat[] = [
  { value: 15, suffix: '+', label: 'Años de tradición' },
  { value: 4, label: 'Municipios atendidos' },
  { value: 10, suffix: '+', label: 'Productos en catálogo' },
  { value: 1000, suffix: '+', label: 'Familias atendidas' },
];

export const ABOUT_VALUES = [
  'Calidad constante en cada lote',
  'Frescura garantizada a diario',
  'Cercanía con clientes y aliados',
  'Compromiso con el crecimiento regional',
] as const;

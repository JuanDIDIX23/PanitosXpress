export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  rating: number;
}

/** Testimonios de ejemplo (editables). Reemplaza por reseñas reales de clientes. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Desde que trabajo con PANITOS mis clientes notan la diferencia. El pan siempre llega fresco y a tiempo.',
    author: 'María Fernanda Ríos',
    role: 'Tienda La Esquina',
    city: 'Ibagué',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'La atención comercial es excelente. Resuelven cualquier pedido rápido y los precios me ayudan a vender más.',
    author: 'Carlos Andrés Gómez',
    role: 'Supermercado El Ahorro',
    city: 'Espinal',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'En la cafetería usamos sus panes todos los días. Calidad constante y un sabor que los clientes piden.',
    author: 'Laura Jiménez',
    role: 'Café Aroma',
    city: 'Fusagasugá',
    rating: 5,
  },
  {
    id: 't4',
    quote:
      'Son cumplidos y serios. Para un distribuidor eso vale oro: nunca me quedan mal con las entregas.',
    author: 'Jorge Eliécer Patiño',
    role: 'Distribuidora Patiño',
    city: 'Icononzo',
    rating: 5,
  },
  {
    id: 't5',
    quote:
      'Empecé con un pedido pequeño y hoy son mi proveedor principal de panadería. Crecimos juntos.',
    author: 'Sandra Milena Ospina',
    role: 'Minimercado Sandra',
    city: 'Ibagué',
    rating: 5,
  },
];

import { Croissant, Sandwich, Cookie, CakeSlice, Wheat, Donut } from 'lucide-react';
import type { Product } from './types';

/**
 * Catálogo inicial (seed) de PANITOS XPRESS.
 *
 * Esta fuente local permite mostrar el catálogo sin backend. La capa de servicio
 * (`productsService`) y el hook (`useProducts`) están diseñados para conmutar a
 * Supabase sin cambios en la UI cuando el catálogo se gestione en base de datos.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'pan-perro',
    name: 'Pan perro',
    description: 'Suave y esponjoso, perfecto para perros calientes con todo el sabor.',
    category: 'Panes',
    icon: Sandwich,
    featured: true,
  },
  {
    id: 'pan-hamburguesa',
    name: 'Pan hamburguesa',
    description: 'Tierno y resistente, el complemento ideal para hamburguesas jugosas.',
    category: 'Panes',
    icon: Sandwich,
    featured: true,
  },
  {
    id: 'pan-tajado',
    name: 'Pan tajado',
    description: 'Rebanadas parejas y frescas para sándwiches, desayunos y onces.',
    category: 'Panes',
    icon: Wheat,
    featured: true,
  },
  {
    id: 'tostadas',
    name: 'Tostadas',
    description: 'Crocantes y doradas, ideales para acompañar el café de la mañana.',
    category: 'Tostados',
    icon: Wheat,
  },
  {
    id: 'cucas',
    name: 'Cucas',
    description: 'La galleta tradicional con su sabor de siempre, dulce y reconfortante.',
    category: 'Galletería',
    icon: Cookie,
  },
  {
    id: 'pan-coco',
    name: 'Pan coco',
    description: 'Pan dulce con coco rallado, suave por dentro y delicioso en cada bocado.',
    category: 'Panes',
    icon: Croissant,
  },
  {
    id: 'mantecada',
    name: 'Mantecada',
    description: 'Bizcocho mantecoso y aromático, esponjoso como hecho en casa.',
    category: 'Pastelería',
    icon: CakeSlice,
    featured: true,
  },
  {
    id: 'pan-blanco',
    name: 'Pan blanco',
    description: 'El clásico de la canasta familiar, fresco todos los días.',
    category: 'Panes',
    icon: Croissant,
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    description: 'Pequeños ponqués decorados, perfectos para antojos y celebraciones.',
    category: 'Pastelería',
    icon: Donut,
  },
  {
    id: 'galletas',
    name: 'Galletas',
    description: 'Variedad de galletas horneadas con la receta y el cariño de siempre.',
    category: 'Galletería',
    icon: Cookie,
  },
];

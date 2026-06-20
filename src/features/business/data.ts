import { CalendarCheck, HeartHandshake, Sparkles, Tags, Headset } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Store, ShoppingCart, Coffee, UtensilsCrossed, Truck } from 'lucide-react';
import { CITIES } from '@/shared/constants/site';
import type { SelectOption } from '@/shared/ui';

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** Beneficios de la propuesta comercial B2B. */
export const BUSINESS_BENEFITS: Benefit[] = [
  {
    icon: CalendarCheck,
    title: 'Entregas programadas',
    description: 'Rutas y horarios fijos para que nunca te falte producto en el mostrador.',
  },
  {
    icon: HeartHandshake,
    title: 'Atención personalizada',
    description: 'Un asesor comercial dedicado que entiende las necesidades de tu negocio.',
  },
  {
    icon: Sparkles,
    title: 'Productos frescos',
    description: 'Horneado diario y cadena de frescura que tus clientes notan y agradecen.',
  },
  {
    icon: Tags,
    title: 'Precios especiales',
    description: 'Condiciones mayoristas competitivas que mejoran tu margen de ganancia.',
  },
  {
    icon: Headset,
    title: 'Acompañamiento comercial',
    description: 'Te ayudamos a vender más con surtido, exhibición y respuesta rápida.',
  },
];

export interface Audience {
  icon: LucideIcon;
  label: string;
}

/** Tipos de aliados comerciales a los que atiende PANITOS XPRESS. */
export const BUSINESS_AUDIENCES: Audience[] = [
  { icon: Store, label: 'Tiendas' },
  { icon: ShoppingCart, label: 'Supermercados' },
  { icon: Coffee, label: 'Cafeterías' },
  { icon: UtensilsCrossed, label: 'Restaurantes' },
  { icon: Truck, label: 'Distribuidores' },
];

/** Opciones de tipo de negocio para el formulario. */
export const BUSINESS_TYPE_OPTIONS: SelectOption[] = [
  { value: 'Tienda', label: 'Tienda' },
  { value: 'Supermercado', label: 'Supermercado' },
  { value: 'Cafetería', label: 'Cafetería' },
  { value: 'Restaurante', label: 'Restaurante' },
  { value: 'Distribuidor', label: 'Distribuidor' },
  { value: 'Otro', label: 'Otro' },
];

/** Opciones de ciudad (cobertura actual + opción abierta). */
export const CITY_OPTIONS: SelectOption[] = [
  ...CITIES.map((city) => ({ value: city, label: city })),
  { value: 'Otra', label: 'Otra ciudad' },
];

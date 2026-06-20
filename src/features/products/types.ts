import type { LucideIcon } from 'lucide-react';

export type ProductCategory = 'Panes' | 'Pastelería' | 'Galletería' | 'Tostados';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  /** Ícono temporal mientras se incorporan fotografías reales. */
  icon: LucideIcon;
  /** Indica si se destaca en el catálogo. */
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  'Panes',
  'Pastelería',
  'Galletería',
  'Tostados',
] as const;

/**
 * Definición única de la navegación principal.
 *
 * Cada item apunta a una ruta dedicada (`path`) y, cuando aplica, a un ancla de
 * sección dentro de la home (`hash`). Esto permite navegación con scroll suave
 * en la página de inicio y rutas independientes para enlaces directos/SEO.
 */
export interface NavItem {
  label: string;
  path: string;
  hash?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', path: '/', hash: '#inicio' },
  { label: 'Productos', path: '/productos', hash: '#productos' },
  { label: 'Cobertura', path: '/cobertura', hash: '#cobertura' },
  { label: 'Negocios', path: '/negocios', hash: '#negocios' },
  { label: 'Nosotros', path: '/nosotros', hash: '#nosotros' },
  { label: 'Contacto', path: '/contacto', hash: '#contacto' },
] as const;

/** Texto del CTA comercial principal, reutilizado en navbar, hero y secciones. */
export const PRIMARY_CTA_LABEL = 'Quiero vender PANITOS';
export const BUSINESS_CTA_LABEL = 'Quiero trabajar con PANITOS';

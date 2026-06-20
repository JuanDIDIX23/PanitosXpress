/**
 * Configuración central de la marca y datos de contacto.
 *
 * ⚠️ VALORES PLACEHOLDER: reemplaza el teléfono, correo y redes por los datos
 * reales de PANITOS XPRESS. Todo está centralizado aquí para cambiarlo en un
 * único lugar y que se refleje en CTAs, formularios, footer y enlaces de WhatsApp.
 */
export const SITE = {
  name: 'PANITOS XPRESS',
  shortName: 'PANITOS',
  legalName: 'PANITOS XPRESS',
  tagline: 'El sabor que acompaña a miles de familias.',
  description:
    'Tradición, calidad y distribución que conecta al Tolima con cada mesa.',
  url: 'https://panitosxpress.com',
  foundedYear: 2009,

  contact: {
    // Número en formato internacional sin signos (para enlaces wa.me).
    whatsappNumber: '573000000000',
    // Texto legible para mostrar en pantalla.
    whatsappDisplay: '+57 300 000 0000',
    phone: '+57 300 000 0000',
    email: 'comercial@panitosxpress.com',
    address: 'Ibagué, Tolima — Colombia',
  },

  social: {
    instagram: 'https://instagram.com/panitosxpress',
    facebook: 'https://facebook.com/panitosxpress',
    tiktok: 'https://tiktok.com/@panitosxpress',
  },
} as const;

/** Municipios donde PANITOS XPRESS tiene cobertura actual. */
export const CITIES = [
  'Ibagué',
  'Icononzo',
  'Espinal',
  'Fusagasugá',
] as const;

export type City = (typeof CITIES)[number];

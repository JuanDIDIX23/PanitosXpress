import { SITE } from '@/shared/constants/site';

/**
 * Construye un enlace de WhatsApp (wa.me) con un mensaje opcional prellenado.
 * Usa el número configurado en `SITE.contact.whatsappNumber`.
 */
export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${SITE.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensaje predeterminado para consultas comerciales (B2B). */
export const WHATSAPP_BUSINESS_MESSAGE =
  `Hola ${SITE.name} 👋, quiero información para vender sus productos en mi negocio.`;

/** Mensaje predeterminado para consultas generales. */
export const WHATSAPP_GENERAL_MESSAGE =
  `Hola ${SITE.name} 👋, me gustaría recibir más información.`;

/** Genera un mensaje de consulta para un producto específico. */
export function productWhatsAppMessage(productName: string): string {
  return `Hola ${SITE.name} 👋, estoy interesado/a en "${productName}". ¿Me pueden dar más información?`;
}

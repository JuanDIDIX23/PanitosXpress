import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, WHATSAPP_GENERAL_MESSAGE } from '@/shared/utils/whatsapp';

/**
 * Botón flotante de WhatsApp, presente en todo el sitio.
 * Canal directo de conversión; aparece con una animación sutil.
 */
export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppLink(WHATSAPP_GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-premium focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-display text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[10rem] group-hover:opacity-100 sm:inline">
        Escríbenos
      </span>
    </motion.a>
  );
}

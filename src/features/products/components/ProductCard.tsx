import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Badge, ImagePlaceholder } from '@/shared/ui';
import { fadeUp } from '@/shared/constants/motion';
import { buildWhatsAppLink, productWhatsAppMessage } from '@/shared/utils/whatsapp';
import type { Product } from '../types';

export interface ProductCardProps {
  product: Product;
}

/** Tarjeta de producto premium con placeholder de imagen y CTA de WhatsApp. */
export function ProductCard({ product }: ProductCardProps) {
  const { name, description, category, icon, featured } = product;

  return (
    <motion.article
      variants={fadeUp}
      className="group flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImagePlaceholder
          icon={icon}
          tone="cream"
          label={name}
          className="h-full w-full transition-transform duration-700 ease-premium group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge variant="glass" size="sm">
            {category}
          </Badge>
          {featured && (
            <Badge variant="gold" size="sm">
              Destacado
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-lg font-bold text-primary-900">{name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-ink-soft">{description}</p>

        <a
          href={buildWhatsAppLink(productWhatsAppMessage(name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Consultar ${name} por WhatsApp`}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary/5 px-4 py-2.5 font-display text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-primary"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Consultar por WhatsApp
        </a>
      </div>
    </motion.article>
  );
}

import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { Badge } from '@/shared/ui';
import { fadeUp } from '@/shared/constants/motion';
import type { CoverageCity } from '../data';

export interface CoverageCardProps {
  city: CoverageCity;
}

export function CoverageCard({ city }: CoverageCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      className="group flex gap-4 rounded-2xl border border-primary/10 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
          city.isHub ? 'bg-gold/15 text-gold-700' : 'bg-primary/10 text-primary'
        }`}
      >
        <MapPin className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-bold text-primary-900">{city.name}</h3>
          {city.isHub && (
            <Badge variant="gold" size="sm">
              <Star className="h-3 w-3" aria-hidden="true" />
              Sede principal
            </Badge>
          )}
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          {city.department}
        </p>
        <p className="text-sm leading-relaxed text-ink-soft">{city.description}</p>
      </div>
    </motion.article>
  );
}

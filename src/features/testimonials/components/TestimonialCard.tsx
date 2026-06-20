import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '../data';

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { quote, author, role, city, rating } = testimonial;
  const initials = author
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <figure className="flex h-full flex-col gap-5 rounded-3xl border border-primary/10 bg-white p-7 shadow-card">
      <Quote className="h-9 w-9 text-gold" aria-hidden="true" />

      <blockquote className="flex-1 text-base leading-relaxed text-ink">"{quote}"</blockquote>

      <div className="flex items-center gap-1" aria-label={`${rating} de 5 estrellas`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={index < rating ? 'h-4 w-4 fill-gold text-gold' : 'h-4 w-4 text-ink-muted'}
            aria-hidden="true"
          />
        ))}
      </div>

      <figcaption className="flex items-center gap-3 border-t border-primary/10 pt-5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold uppercase text-white"
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="leading-tight">
          <p className="font-display text-sm font-bold text-primary-900">{author}</p>
          <p className="text-xs text-ink-soft">
            {role} · {city}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

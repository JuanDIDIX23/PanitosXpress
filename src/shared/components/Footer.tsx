import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { NAV_ITEMS } from '@/shared/constants/navigation';
import { SITE, CITIES } from '@/shared/constants/site';
import { Container } from '@/shared/ui';
import { buildWhatsAppLink, WHATSAPP_GENERAL_MESSAGE } from '@/shared/utils/whatsapp';
import { Logo } from './Logo';

const SOCIAL = [
  { label: 'Instagram', href: SITE.social.instagram, Icon: Instagram },
  { label: 'Facebook', href: SITE.social.facebook, Icon: Facebook },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-gradient text-white">
      {/* Acentos decorativos */}
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

      <Container className="relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Marca */}
          <div className="flex flex-col gap-5">
            <Logo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              {SITE.description} Llevamos frescura y tradición a tiendas, supermercados, cafeterías y
              hogares del centro de Colombia.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Pie de página">
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gold">
              Navegación
            </h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Cobertura */}
          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gold">
              Cobertura
            </h3>
            <ul className="flex flex-col gap-2.5">
              {CITIES.map((city) => (
                <li key={city} className="flex items-center gap-2 text-sm text-white/70">
                  <MapPin className="h-4 w-4 text-gold/80" aria-hidden="true" />
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gold">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={buildWhatsAppLink(WHATSAPP_GENERAL_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-gold/80" aria-hidden="true" />
                  {SITE.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-gold/80" aria-hidden="true" />
                  {SITE.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-gold/80" aria-hidden="true" />
                  {SITE.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/70">
                <MapPin className="h-4 w-4 text-gold/80" aria-hidden="true" />
                {SITE.contact.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>
            © {year} {SITE.legalName}. Todos los derechos reservados.
          </p>
          <p>Hecho con dedicación en el Tolima, Colombia 🇨🇴</p>
        </div>
      </Container>
    </footer>
  );
}

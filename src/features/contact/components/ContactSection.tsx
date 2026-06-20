import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { Container, SectionTitle } from '@/shared/ui';
import { SITE } from '@/shared/constants/site';
import { fadeUp, slideInLeft, staggerContainer, viewportOnce } from '@/shared/constants/motion';
import { buildWhatsAppLink, WHATSAPP_GENERAL_MESSAGE } from '@/shared/utils/whatsapp';
import { ContactForm } from './ContactForm';

const CHANNELS = [
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: SITE.contact.whatsappDisplay,
    href: buildWhatsAppLink(WHATSAPP_GENERAL_MESSAGE),
    external: true,
  },
  {
    icon: Mail,
    title: 'Correo',
    value: SITE.contact.email,
    href: `mailto:${SITE.contact.email}`,
    external: false,
  },
  {
    icon: MapPin,
    title: 'Ubicación',
    value: SITE.contact.address,
    href: undefined,
    external: false,
  },
] as const;

/** Sección de contacto: canales directos + formulario conectado a Supabase. */
export function ContactSection() {
  return (
    <section id="contacto" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Hablemos"
          title="Estamos para atenderte"
          description="¿Tienes una duda, una propuesta o quieres hacer un pedido? Escríbenos y te respondemos lo antes posible."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Canales de contacto */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4"
          >
            {CHANNELS.map(({ icon: Icon, title, value, href, external }) => {
              const content = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-sm font-bold text-primary-900">{title}</p>
                    <p className="text-sm text-ink-soft">{value}</p>
                  </div>
                </>
              );

              return (
                <motion.div key={title} variants={slideInLeft}>
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-cream/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-cream/50 p-4">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}

            <motion.div variants={fadeUp} className="mt-2 flex gap-3">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Formulario */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

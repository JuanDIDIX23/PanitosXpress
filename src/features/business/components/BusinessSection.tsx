import { motion } from 'framer-motion';
import { Container } from '@/shared/ui';
import { fadeUp, slideInLeft, staggerContainer, viewportOnce } from '@/shared/constants/motion';
import { BUSINESS_AUDIENCES, BUSINESS_BENEFITS } from '../data';
import { BusinessForm } from './BusinessForm';

/**
 * Sección de Negocios (B2B) — la más importante del sitio.
 * Comunica la propuesta de valor comercial y captura leads con `BusinessForm`.
 */
export function BusinessSection() {
  return (
    <section id="negocios" className="relative overflow-hidden bg-primary-900 py-20 text-white sm:py-28">
      {/* Fondo decorativo */}
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />

      <Container className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Columna de propuesta de valor */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-7"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-gold ring-1 ring-white/15"
          >
            Oportunidad comercial
          </motion.span>

          <motion.h2 variants={fadeUp} className="text-display-sm font-bold text-white">
            Quiero trabajar con <span className="text-gradient-gold">PANITOS</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="max-w-lg text-lg leading-relaxed text-white/80">
            Convierte tu negocio en un punto de venta confiable. Te acompañamos con producto fresco,
            condiciones especiales y un equipo comercial pendiente de tu crecimiento.
          </motion.p>

          {/* Audiencias */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5">
            {BUSINESS_AUDIENCES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 font-display text-sm font-medium text-white ring-1 ring-white/10"
              >
                <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                {label}
              </span>
            ))}
          </motion.div>

          {/* Beneficios */}
          <motion.ul
            variants={staggerContainer(0.1)}
            className="mt-2 grid gap-4 sm:grid-cols-2"
          >
            {BUSINESS_BENEFITS.map(({ icon: Icon, title, description }) => (
              <motion.li
                key={title}
                variants={slideInLeft}
                className="flex gap-3 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <h3 className="font-display text-sm font-bold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">{description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Columna del formulario */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:pt-4"
        >
          <div className="mb-4 text-center lg:text-left">
            <h3 className="font-display text-xl font-bold text-white">
              Cuéntanos sobre tu negocio
            </h3>
            <p className="text-sm text-white/70">Te contactamos en menos de 24 horas hábiles.</p>
          </div>
          <BusinessForm />
        </motion.div>
      </Container>
    </section>
  );
}

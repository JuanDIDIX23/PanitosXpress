import { motion } from 'framer-motion';
import { Truck, Clock, Leaf } from 'lucide-react';
import { Container, SectionTitle } from '@/shared/ui';
import { staggerContainer, fadeUp, slideInLeft, viewportOnce } from '@/shared/constants/motion';
import { COVERAGE_CITIES, COVERAGE_STATS } from '../data';
import { CoverageCard } from './CoverageCard';
import { CoverageMap } from './CoverageMap';

const LOGISTICS = [
  { icon: Truck, label: 'Rutas de distribución propias' },
  { icon: Clock, label: 'Entregas programadas y puntuales' },
  { icon: Leaf, label: 'Cadena de frescura garantizada' },
] as const;

/** Sección de cobertura: mapa estilizado, tarjetas por municipio e indicadores logísticos. */
export function CoverageSection() {
  return (
    <section id="cobertura" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Dónde estamos"
          title="Cobertura que conecta al Tolima"
          description="Operamos con logística propia para garantizar producto fresco, entregas puntuales y un crecimiento constante hacia nuevas regiones del centro de Colombia."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <CoverageMap />
          </motion.div>

          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4"
          >
            {COVERAGE_CITIES.map((city) => (
              <CoverageCard key={city.name} city={city} />
            ))}
          </motion.div>
        </div>

        {/* Indicadores logísticos */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-3"
        >
          {LOGISTICS.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-display text-sm font-semibold text-primary-900">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Estadísticas */}
        <motion.dl
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-1 gap-6 rounded-3xl bg-brand-gradient p-8 text-center text-white sm:grid-cols-3 sm:p-10"
        >
          {COVERAGE_STATS.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="flex flex-col gap-1">
              <dt className="order-2 text-sm text-white/70">{stat.label}</dt>
              <dd className="order-1 font-display text-4xl font-extrabold text-gold sm:text-5xl">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

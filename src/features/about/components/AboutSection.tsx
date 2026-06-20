import { motion } from 'framer-motion';
import { Check, ImageIcon } from 'lucide-react';
import { Container, SectionTitle, ImagePlaceholder } from '@/shared/ui';
import { fadeUp, slideInRight, staggerContainer, viewportOnce } from '@/shared/constants/motion';
import { ABOUT_STATS, ABOUT_VALUES } from '../data';
import { StatCounter } from './StatCounter';
import { Timeline } from './Timeline';

/** Sección "Nosotros": historia, valores, línea de tiempo y estadísticas. */
export function AboutSection() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Nuestra historia"
          title="De una receta de familia a una marca regional"
          description="PANITOS XPRESS nació del esfuerzo de una familia tolimense que convirtió su pasión por el pan en una empresa que hoy acompaña a miles de hogares y negocios."
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Collage de placeholders + valores */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <ImagePlaceholder
                icon={ImageIcon}
                tone="primary"
                label="Nuestros inicios"
                className="aspect-[3/4] rounded-3xl"
              />
              <div className="flex flex-col gap-4">
                <ImagePlaceholder
                  icon={ImageIcon}
                  tone="gold"
                  label="El equipo"
                  className="aspect-square rounded-3xl"
                />
                <ImagePlaceholder
                  icon={ImageIcon}
                  tone="cream"
                  label="La planta"
                  className="aspect-square rounded-3xl"
                />
              </div>
            </motion.div>

            <motion.ul variants={fadeUp} className="grid gap-3 sm:grid-cols-2">
              {ABOUT_VALUES.map((value) => (
                <li key={value} className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={3} />
                  </span>
                  {value}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Línea de tiempo */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <Timeline />
          </motion.div>
        </div>

        {/* Estadísticas */}
        <div className="mt-16 grid grid-cols-2 gap-8 rounded-3xl border border-primary/10 bg-cream/60 p-8 sm:p-10 lg:grid-cols-4">
          {ABOUT_STATS.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}

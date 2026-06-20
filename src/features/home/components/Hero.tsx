import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShoppingBag, MapPin, Sparkles, Headphones, Mouse } from 'lucide-react';
import { Container } from '@/shared/ui';
import { SITE } from '@/shared/constants/site';
import { PRIMARY_CTA_LABEL } from '@/shared/constants/navigation';
import { fadeUp, staggerContainer } from '@/shared/constants/motion';

const HIGHLIGHTS = [
  { icon: MapPin, label: 'Presencia regional', value: '4 municipios' },
  { icon: Sparkles, label: 'Productos frescos', value: 'Cada día' },
  { icon: Headphones, label: 'Atención comercial', value: 'Personalizada' },
] as const;

/** Elementos flotantes decorativos que aportan profundidad al hero. */
function FloatingShapes() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl animate-float-slow" />
      <div className="absolute right-0 top-10 h-80 w-80 rounded-full bg-gold/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-secondary/10 blur-3xl animate-float-slow" />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pt-24"
    >
      {/* Capas de fondo: malla de gradientes + formas flotantes */}
      <div className="absolute inset-0 bg-hero-mesh" aria-hidden="true" />
      <FloatingShapes />

      <Container className="relative z-10 grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        {/* Columna de texto */}
        <motion.div
          variants={staggerContainer(0.14, 0.1)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-soft ring-1 ring-primary/10 backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Panificadora colombiana · Tolima
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-display-lg font-extrabold text-primary-900"
          >
            El sabor que acompaña a{' '}
            <span className="text-gradient-gold">miles de familias.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            {SITE.description}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/productos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-display text-base font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-card-hover"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              Ver productos
            </Link>
            <Link
              to="/negocios"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 py-3.5 font-display text-base font-semibold text-primary-900 shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
            >
              {PRIMARY_CTA_LABEL}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Indicadores animados */}
          <motion.dl
            variants={fadeUp}
            className="mt-4 grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl bg-white/70 p-3 shadow-soft ring-1 ring-primary/5 backdrop-blur"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <dt className="text-xs text-ink-muted">{label}</dt>
                  <dd className="font-display text-sm font-bold text-primary-900">{value}</dd>
                </div>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Columna visual: composición de placeholders con profundidad */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-brand-gradient shadow-premium">
            <div className="absolute inset-0 bg-hero-mesh opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center text-white/90">
              <ShoppingBag className="h-16 w-16 opacity-80" strokeWidth={1.2} aria-hidden="true" />
              <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-white/70">
                Imagen destacada
              </p>
            </div>
          </div>

          {/* Tarjeta flotante de estadística */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card-hover"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-2xl font-extrabold text-primary-900">+15</p>
              <p className="text-xs text-ink-soft">años de tradición</p>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Indicador de scroll */}
      <motion.a
        href="#productos"
        aria-label="Desplázate para ver más"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-primary/60 sm:flex"
      >
        <span className="font-display text-xs font-medium uppercase tracking-widest">Descubre</span>
        <Mouse className="h-6 w-6 animate-scroll-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}

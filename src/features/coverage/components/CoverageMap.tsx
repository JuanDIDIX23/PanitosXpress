import { motion } from 'framer-motion';
import { COVERAGE_CITIES } from '../data';

/**
 * Mapa estilizado (no geográfico) que representa la región del centro de
 * Colombia con pines animados para cada municipio cubierto. Es decorativo y
 * transmite la capacidad de distribución de forma visual.
 */
export function CoverageMap() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] bg-brand-gradient p-6 shadow-premium">
      <div className="absolute inset-0 bg-hero-mesh opacity-30" aria-hidden="true" />

      {/* Cuadrícula sutil de fondo */}
      <svg
        className="absolute inset-0 h-full w-full text-white/[0.06]"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Forma abstracta de la región */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M28 30 Q40 18 56 24 Q74 30 80 46 Q86 62 72 74 Q56 86 40 78 Q24 70 22 52 Q20 38 28 30 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(244,185,66,0.5)"
          strokeWidth="0.6"
          strokeDasharray="2 2"
        />
        {/* Líneas de ruta entre el hub y los demás municipios */}
        {COVERAGE_CITIES.filter((c) => !c.isHub).map((city) => (
          <line
            key={city.name}
            x1="38"
            y1="46"
            x2={parseFloat(city.position.left)}
            y2={parseFloat(city.position.top)}
            stroke="rgba(244,185,66,0.35)"
            strokeWidth="0.5"
            strokeDasharray="1.5 1.5"
          />
        ))}
      </svg>

      {/* Pines animados */}
      {COVERAGE_CITIES.map((city, index) => (
        <motion.div
          key={city.name}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.15, type: 'spring', stiffness: 200, damping: 14 }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ top: city.position.top, left: city.position.left }}
        >
          <div className="relative flex flex-col items-center">
            {city.isHub && (
              <span className="absolute -inset-3 animate-ping rounded-full bg-gold/40" />
            )}
            <span
              className={`relative z-10 flex h-4 w-4 items-center justify-center rounded-full ring-4 ${
                city.isHub ? 'bg-gold ring-gold/30' : 'bg-secondary ring-secondary/30'
              }`}
            />
            <span className="mt-1.5 whitespace-nowrap rounded-full bg-white/90 px-2 py-0.5 font-display text-[0.65rem] font-bold text-primary-900 shadow-sm">
              {city.name}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

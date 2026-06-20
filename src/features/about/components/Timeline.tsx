import { motion } from 'framer-motion';
import { staggerContainer, viewportOnce } from '@/shared/constants/motion';
import { MILESTONES } from '../data';

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/** Línea de tiempo vertical moderna con la historia de la empresa. */
export function Timeline() {
  return (
    <motion.ol
      variants={staggerContainer(0.14)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative ml-3 border-l-2 border-dashed border-primary/20"
    >
      {MILESTONES.map((milestone) => (
        <motion.li key={milestone.year} variants={itemVariants} className="relative pb-9 pl-8 last:pb-0">
          <span className="absolute -left-[0.5625rem] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary ring-4 ring-secondary/20" />
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-primary">
            {milestone.year}
          </span>
          <h3 className="mt-2 font-display text-lg font-bold text-primary-900">{milestone.title}</h3>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-soft">
            {milestone.description}
          </p>
        </motion.li>
      ))}
    </motion.ol>
  );
}

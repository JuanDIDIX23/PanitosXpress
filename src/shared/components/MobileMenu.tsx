import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { NAV_ITEMS, PRIMARY_CTA_LABEL } from '@/shared/constants/navigation';
import { SITE } from '@/shared/constants/site';
import { useLockBodyScroll } from '@/shared/hooks';
import { Logo } from './Logo';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const panelVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, staggerChildren: 0.07, delayChildren: 0.1 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
};

/**
 * Menú móvil a pantalla completa con animación escalonada (stagger).
 * Bloquea el scroll del fondo mientras está abierto.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useLockBodyScroll(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[90] flex flex-col bg-cream lg:hidden"
        >
          {/* Acentos decorativos de fondo */}
          <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-60" />

          <div className="relative flex items-center justify-between px-5 py-4">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar menú"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-soft focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="relative flex flex-1 flex-col justify-center gap-1 px-7">
            {NAV_ITEMS.map((item) => (
              <motion.div key={item.path} variants={itemVariants}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block border-b border-primary/10 py-4 font-display text-3xl font-bold transition-colors ${
                      isActive ? 'text-secondary' : 'text-primary-900 hover:text-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <motion.div variants={itemVariants} className="relative px-7 pb-10 pt-4">
            <Link
              to="/negocios"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-4 font-display text-base font-semibold text-white shadow-card"
            >
              {PRIMARY_CTA_LABEL}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-center text-sm text-ink-soft">{SITE.contact.whatsappDisplay}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

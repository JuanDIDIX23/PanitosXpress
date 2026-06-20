import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { NAV_ITEMS, PRIMARY_CTA_LABEL } from '@/shared/constants/navigation';
import { useScrollDirection } from '@/shared/hooks';
import { Container } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/**
 * Barra de navegación premium:
 * - Fija y transparente al inicio; cambia a glassmorphism + sombra al hacer scroll.
 * - Se oculta al bajar y reaparece al subir.
 * - Versión móvil con menú a pantalla completa.
 */
export function Navbar() {
  const { direction, scrolled } = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);

  const hidden = direction === 'down' && !menuOpen;

  return (
    <>
      {/* Enlace de salto para accesibilidad por teclado */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>

      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-[80] transition-[background,box-shadow,padding] duration-300',
          scrolled ? 'glass py-2.5 shadow-soft' : 'bg-transparent py-4',
        )}
      >
        <Container className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="Ir al inicio" className="shrink-0 rounded-lg">
            <Logo />
          </Link>

          {/* Navegación de escritorio */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-4 py-2 font-display text-sm font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-ink hover:text-primary',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-secondary"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/negocios"
              className="hidden rounded-full bg-secondary px-5 py-2.5 font-display text-sm font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-600 hover:shadow-card-hover sm:inline-flex"
            >
              {PRIMARY_CTA_LABEL}
            </Link>

            {/* Botón hamburguesa (móvil) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
                scrolled ? 'text-primary hover:bg-primary/5' : 'text-primary-900 hover:bg-white/40',
              )}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

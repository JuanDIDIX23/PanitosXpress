import type { Config } from 'tailwindcss';

/**
 * Tema de marca PANITOS XPRESS.
 * Paleta institucional, tipografías y utilidades de animación se centralizan aquí
 * para mantener una identidad visual consistente en todo el sitio.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        // Azul institucional (color principal)
        primary: {
          DEFAULT: '#0F4C81',
          50: '#EAF2F9',
          100: '#CBDDEE',
          200: '#9FC0DD',
          300: '#6F9FC9',
          400: '#3D78AB',
          500: '#1A5A92',
          600: '#0F4C81',
          700: '#0C3E6B',
          800: '#0A3155',
          900: '#072540',
          950: '#04182B',
        },
        // Rojo (color secundario)
        secondary: {
          DEFAULT: '#D62828',
          50: '#FBEAEA',
          100: '#F6CBCB',
          200: '#ED9C9C',
          300: '#E36A6A',
          400: '#DC4646',
          500: '#D62828',
          600: '#B71F1F',
          700: '#931919',
          800: '#6F1313',
          900: '#4C0D0D',
        },
        // Dorado (complementario / acentos premium)
        gold: {
          DEFAULT: '#F4B942',
          50: '#FEF8EC',
          100: '#FCEBC6',
          200: '#F9D88A',
          300: '#F6C75C',
          400: '#F4B942',
          500: '#E5A21F',
          600: '#C2851A',
          700: '#946317',
        },
        // Crema (fondos suaves)
        cream: {
          DEFAULT: '#FFF8EF',
          100: '#FFFCF8',
          200: '#FFF8EF',
          300: '#FBEFDF',
        },
        // Texto base
        ink: {
          DEFAULT: '#374151',
          soft: '#6B7280',
          muted: '#9CA3AF',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['clamp(2rem, 5vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2.5rem, 6vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3rem, 8vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(15, 76, 129, 0.08)',
        card: '0 8px 30px -8px rgba(15, 76, 129, 0.12)',
        'card-hover': '0 20px 50px -12px rgba(15, 76, 129, 0.25)',
        premium: '0 30px 80px -20px rgba(7, 37, 64, 0.35)',
        glow: '0 0 0 1px rgba(244, 185, 66, 0.4), 0 8px 30px -6px rgba(244, 185, 66, 0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0F4C81 0%, #072540 100%)',
        'brand-radial': 'radial-gradient(ellipse at top, rgba(15,76,129,0.12), transparent 60%)',
        'gold-gradient': 'linear-gradient(135deg, #F6C75C 0%, #E5A21F 100%)',
        'hero-mesh':
          'radial-gradient(at 20% 20%, rgba(15,76,129,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(214,40,40,0.10) 0px, transparent 50%), radial-gradient(at 80% 90%, rgba(244,185,66,0.18) 0px, transparent 50%)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'scroll-bounce': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
        'scroll-bounce': 'scroll-bounce 1.8s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;

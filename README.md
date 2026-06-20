# 🥖 PANITOS XPRESS — Sitio web oficial

Página web institucional de **PANITOS XPRESS**, panificadora colombiana con presencia en el centro del país (Ibagué, Espinal, Icononzo y Fusagasugá) y visión de expansión nacional.

El sitio está orientado a **fortalecer la marca y captar clientes comerciales (B2B)**: tiendas, supermercados, cafeterías, restaurantes y distribuidores. No es una tienda en línea: su objetivo es generar confianza y convertir visitantes en oportunidades de negocio.

> Construido como una base tecnológica escalable, lista para crecer hacia portal de distribuidores, panel administrativo, e-commerce e integraciones futuras.

---

## ✨ Características

- **Diseño premium** con identidad de marca, animaciones cinematográficas (Framer Motion) y experiencia mobile-first.
- **Navbar inteligente**: transparente al inicio, glassmorphism al hacer scroll, se oculta al bajar y reaparece al subir; menú móvil a pantalla completa.
- **Secciones completas**: Hero, Catálogo de productos (con búsqueda y filtros), Cobertura con mapa estilizado, **Negocios (B2B)**, Nosotros (historia + estadísticas animadas), Testimonios (carrusel) y Contacto.
- **Formularios conectados a Supabase** con validación (Zod + React Hook Form) y **degradación elegante** si el backend no está configurado.
- **Arquitectura por dominios** con separación estricta: `UI → Hooks → Services → Supabase`.
- **Optimizado**: code splitting por ruta, lazy loading, fuentes self-hosted, SEO y accesibilidad.

---

## 🧱 Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Frontend | React 18 + TypeScript (strict) + Vite |
| Estilos | TailwindCSS |
| Animaciones | Framer Motion |
| Íconos | Lucide React |
| Rutas | React Router DOM (lazy loading) |
| Formularios | React Hook Form + Zod |
| Estado servidor | TanStack Query |
| Carrusel | Embla Carousel |
| Backend | Supabase (PostgreSQL + RLS) |

---

## 🚀 Puesta en marcha

### Requisitos

- Node.js **18+** (recomendado 20+)
- npm

### Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) Configurar variables de entorno para activar Supabase
cp .env.example .env   # en Windows PowerShell: Copy-Item .env.example .env

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abre la URL que indica la consola (por defecto `http://localhost:5173`).

> 💡 El sitio funciona **sin** configurar Supabase. En ese caso los formularios
> muestran un mensaje informativo y ofrecen WhatsApp como alternativa.

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + build de producción (`dist/`) |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | Análisis estático con ESLint |
| `npm run typecheck` | Verificación de tipos con TypeScript |
| `npm run format` | Formatea el código con Prettier |

---

## 🗄️ Configuración de Supabase (paso a paso)

1. Crea un proyecto en [supabase.com](https://supabase.com) (plan gratuito es suficiente).
2. En el panel del proyecto ve a **SQL Editor → New query**, pega el contenido de
   [`supabase/schema.sql`](./supabase/schema.sql) y ejecútalo (botón **Run**).
   Esto crea las tablas `business_leads` y `contact_messages`, habilita **RLS** y
   define las políticas de seguridad.
3. Ve a **Project Settings → API** y copia:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public key** → `VITE_SUPABASE_ANON_KEY`
4. Crea un archivo `.env` (basado en `.env.example`) con esos valores:

   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-anon-public-key
   ```

5. Reinicia `npm run dev`. Los formularios de **Negocios** y **Contacto** ahora
   guardan los datos en Supabase. Puedes verlos en **Table Editor**.

### Modelo de seguridad (RLS)

- La llave pública (`anon`) **solo puede insertar** (registrar leads / enviar mensajes).
- **No puede leer, actualizar ni borrar** datos.
- La lectura queda reservada para `service_role` y para el futuro panel administrativo autenticado (Fase 3).

---

## 🧩 Personalización rápida

| Qué cambiar | Dónde |
| --- | --- |
| WhatsApp, correo, dirección, redes | [`src/shared/constants/site.ts`](./src/shared/constants/site.ts) |
| Municipios de cobertura | `src/shared/constants/site.ts` y [`src/features/coverage/data.ts`](./src/features/coverage/data.ts) |
| Catálogo de productos | [`src/features/products/data.ts`](./src/features/products/data.ts) |
| Testimonios | [`src/features/testimonials/data.ts`](./src/features/testimonials/data.ts) |
| Historia / estadísticas | [`src/features/about/data.ts`](./src/features/about/data.ts) |
| Colores y tipografías | [`tailwind.config.ts`](./tailwind.config.ts) |
| Logo temporal | [`src/shared/components/Logo.tsx`](./src/shared/components/Logo.tsx) |

> El **logo** es tipográfico y temporal. Para usar el oficial, reemplaza el
> contenido de `Logo.tsx` por un `<img />` o un SVG; la estructura ya está lista.

---

## 🏛️ Arquitectura

Arquitectura **basada en dominios** (feature-based), pensada para escalar sin refactorizaciones grandes.

```
src/
├─ app/            # App, providers globales, error boundary
├─ routes/         # Router con lazy loading + páginas
├─ layouts/        # RootLayout (navbar + outlet + footer)
├─ shared/         # UI, componentes, hooks, utils, constants, types reutilizables
│  ├─ ui/          # Button, Input, Card, Modal, Container, Badge, ...
│  ├─ components/  # Navbar, Footer, Logo, WhatsAppButton, ...
│  ├─ hooks/       # useScrollDirection, useMediaQuery, usePageMeta, ...
│  ├─ utils/       # cn, whatsapp
│  └─ constants/   # site, navigation, motion
├─ features/       # Dominios: home, products, coverage, business, about, testimonials, contact
├─ services/       # Acceso a datos (leadsService, contactService)
├─ lib/            # env tipado, queryClient
├─ integrations/   # supabase (client + types)
└─ styles/         # Tailwind base
```

### Flujo de datos (obligatorio)

```
Componentes UI  →  Hooks (TanStack Query)  →  Services  →  Supabase Client
```

La interfaz **nunca** consulta Supabase directamente: no conoce detalles de la base de datos.

### Preparado para el futuro

Rutas y estructura ya contemplan las siguientes fases (basta con agregar páginas y servicios):

- **Fase 2** — Portal de distribuidores, autenticación, pedidos, listas de precios.
- **Fase 3** — Panel administrativo (productos, contenido, municipios, leads).
- **Fase 4** — E-commerce (carrito, pagos, historial, fidelización).
- **Fase 5** — Integración ERP, inventario, logística, apps móviles.

---

## ☁️ Despliegue en Vercel

1. Sube el proyecto a un repositorio (GitHub/GitLab/Bitbucket).
2. En [vercel.com](https://vercel.com) → **Add New → Project** e importa el repo.
3. Vercel detecta Vite automáticamente. Configuración (ya incluida en
   [`vercel.json`](./vercel.json)):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - Rewrites de SPA hacia `index.html` (para que funcionen las rutas).
4. En **Settings → Environment Variables** agrega `VITE_SUPABASE_URL` y
   `VITE_SUPABASE_ANON_KEY`.
5. **Deploy**. ¡Listo!

---

## ✅ Calidad

- TypeScript en modo **strict** (`noUncheckedIndexedAccess`, `noUnusedLocals`, etc.).
- ESLint + Prettier configurados.
- `npm run build`, `npm run typecheck` y `npm run lint` se ejecutan **sin errores**.
- Accesibilidad: navegación por teclado, `focus-visible`, roles/aria, `prefers-reduced-motion`.
- SEO: meta tags, Open Graph, títulos por página, `lang="es"`.

---

Hecho con dedicación para impulsar el crecimiento de **PANITOS XPRESS**. 🇨🇴

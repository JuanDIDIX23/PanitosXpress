import { z } from 'zod';

/**
 * Validación tipada de variables de entorno.
 *
 * Las llaves de Supabase son OPCIONALES a propósito: el sitio debe poder
 * ejecutarse y mostrarse sin backend configurado (degradación elegante).
 * Cuando faltan, `isSupabaseConfigured` es `false` y los formularios informan
 * al usuario en lugar de fallar.
 */
const envSchema = z.object({
  VITE_SUPABASE_URL: z.string().url().optional().or(z.literal('')),
  VITE_SUPABASE_ANON_KEY: z.string().min(1).optional().or(z.literal('')),
});

const parsed = envSchema.safeParse({
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

if (!parsed.success && import.meta.env.DEV) {
  // Solo avisamos en desarrollo; no rompemos la app en producción.
  console.warn('[env] Variables de entorno inválidas:', parsed.error.flatten().fieldErrors);
}

const data = parsed.success ? parsed.data : {};

export const env = {
  supabaseUrl: data.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: data.VITE_SUPABASE_ANON_KEY ?? '',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const;

/** Indica si el backend de Supabase está configurado y listo para usarse. */
export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);

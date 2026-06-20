import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env, isSupabaseConfigured } from '@/lib/env';
import type { Database } from './types';

/**
 * Cliente de Supabase con tipado del esquema.
 *
 * Se crea ÚNICAMENTE si las variables de entorno están presentes. De lo
 * contrario es `null` y las capas de servicio deben manejar la ausencia del
 * backend de forma controlada (degradación elegante). La UI nunca importa
 * este cliente directamente: siempre pasa por services → hooks.
 */
export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export { isSupabaseConfigured };

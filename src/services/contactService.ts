import { supabase, isSupabaseConfigured } from '@/integrations/supabase';
import { fail, ok, type ServiceResult } from '@/shared/types';

/** Datos requeridos para un mensaje de contacto general. */
export interface CreateContactInput {
  nombre: string;
  correo: string;
  telefono?: string;
  mensaje: string;
}

/**
 * Servicio de acceso a datos para mensajes de contacto.
 * Única capa autorizada a hablar con Supabase para la tabla `contact_messages`.
 */
export const contactService = {
  async createMessage(input: CreateContactInput): Promise<ServiceResult> {
    if (!isSupabaseConfigured || !supabase) {
      return fail(
        'not_configured',
        'El envío en línea aún no está disponible. Escríbenos por WhatsApp o al correo y te responderemos pronto.',
      );
    }

    const { error } = await supabase.from('contact_messages').insert({
      nombre: input.nombre.trim(),
      correo: input.correo.trim().toLowerCase(),
      telefono: input.telefono?.trim() || null,
      mensaje: input.mensaje.trim(),
    });

    if (error) {
      return fail('network', 'No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.');
    }

    return ok(undefined);
  },
};

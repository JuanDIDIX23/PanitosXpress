import { supabase, isSupabaseConfigured } from '@/integrations/supabase';
import { fail, ok, type ServiceResult } from '@/shared/types';

/** Datos requeridos para registrar un lead comercial (B2B). */
export interface CreateLeadInput {
  nombre: string;
  negocio: string;
  ciudad: string;
  telefono: string;
  correo: string;
  tipo_negocio: string;
  mensaje?: string;
}

/**
 * Servicio de acceso a datos para leads comerciales.
 * Única capa autorizada a hablar con Supabase para la tabla `business_leads`.
 */
export const leadsService = {
  async createLead(input: CreateLeadInput): Promise<ServiceResult> {
    if (!isSupabaseConfigured || !supabase) {
      return fail(
        'not_configured',
        'El registro en línea aún no está disponible. Escríbenos por WhatsApp y te atenderemos de inmediato.',
      );
    }

    const { error } = await supabase.from('business_leads').insert({
      nombre: input.nombre.trim(),
      negocio: input.negocio.trim(),
      ciudad: input.ciudad.trim(),
      telefono: input.telefono.trim(),
      correo: input.correo.trim().toLowerCase(),
      tipo_negocio: input.tipo_negocio.trim(),
      mensaje: input.mensaje?.trim() || null,
    });

    if (error) {
      return fail('network', 'No pudimos registrar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.');
    }

    return ok(undefined);
  },
};

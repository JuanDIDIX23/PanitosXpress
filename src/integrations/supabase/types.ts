/**
 * Tipos del esquema de base de datos de Supabase.
 *
 * Mantener sincronizado con `supabase/schema.sql`. En el futuro puede
 * regenerarse automáticamente con la CLI de Supabase:
 *   supabase gen types typescript --project-id <id> > src/integrations/supabase/types.ts
 */

export interface Database {
  public: {
    Tables: {
      business_leads: {
        Row: {
          id: string;
          created_at: string;
          nombre: string;
          negocio: string;
          ciudad: string;
          telefono: string;
          correo: string;
          tipo_negocio: string;
          mensaje: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          nombre: string;
          negocio: string;
          ciudad: string;
          telefono: string;
          correo: string;
          tipo_negocio: string;
          mensaje?: string | null;
        };
        Update: Partial<Database['public']['Tables']['business_leads']['Insert']>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          created_at: string;
          nombre: string;
          correo: string;
          telefono: string | null;
          mensaje: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          nombre: string;
          correo: string;
          telefono?: string | null;
          mensaje: string;
        };
        Update: Partial<Database['public']['Tables']['contact_messages']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type BusinessLeadInsert = Database['public']['Tables']['business_leads']['Insert'];
export type ContactMessageInsert = Database['public']['Tables']['contact_messages']['Insert'];

import { z } from 'zod';

/** Esquema de validación del formulario de captación comercial (B2B). */
export const businessLeadSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, 'Ingresa tu nombre completo')
    .max(80, 'Máximo 80 caracteres'),
  negocio: z
    .string()
    .trim()
    .min(2, 'Ingresa el nombre de tu negocio')
    .max(100, 'Máximo 100 caracteres'),
  ciudad: z.string().trim().min(1, 'Selecciona tu ciudad'),
  telefono: z
    .string()
    .trim()
    .min(7, 'Ingresa un teléfono válido')
    .max(20, 'Teléfono demasiado largo')
    .regex(/^[0-9+\s()-]+$/, 'Solo números y signos telefónicos'),
  correo: z.string().trim().email('Ingresa un correo válido'),
  tipo_negocio: z.string().trim().min(1, 'Selecciona el tipo de negocio'),
  mensaje: z.string().trim().max(600, 'Máximo 600 caracteres').optional(),
});

export type BusinessLeadFormValues = z.infer<typeof businessLeadSchema>;

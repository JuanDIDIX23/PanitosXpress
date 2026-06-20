import { z } from 'zod';

/** Esquema de validación del formulario de contacto general. */
export const contactSchema = z.object({
  nombre: z.string().trim().min(2, 'Ingresa tu nombre').max(80, 'Máximo 80 caracteres'),
  correo: z.string().trim().email('Ingresa un correo válido'),
  telefono: z
    .string()
    .trim()
    .max(20, 'Teléfono demasiado largo')
    .regex(/^[0-9+\s()-]*$/, 'Solo números y signos telefónicos')
    .optional()
    .or(z.literal('')),
  mensaje: z
    .string()
    .trim()
    .min(10, 'Cuéntanos un poco más (mín. 10 caracteres)')
    .max(800, 'Máximo 800 caracteres'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

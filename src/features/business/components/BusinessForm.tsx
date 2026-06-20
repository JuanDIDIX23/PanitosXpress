import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { Button, Input, Select, Textarea } from '@/shared/ui';
import { buildWhatsAppLink, WHATSAPP_BUSINESS_MESSAGE } from '@/shared/utils/whatsapp';
import { businessLeadSchema, type BusinessLeadFormValues } from '../schema';
import { BUSINESS_TYPE_OPTIONS, CITY_OPTIONS } from '../data';
import { useCreateLead } from '../hooks/useCreateLead';

/**
 * Formulario de captación comercial (B2B).
 * Validación con Zod + React Hook Form; envío vía `useCreateLead` →
 * `leadsService` → Supabase. Incluye fallback por WhatsApp y degradación
 * elegante cuando el backend no está configurado.
 */
export function BusinessForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BusinessLeadFormValues>({
    resolver: zodResolver(businessLeadSchema),
  });

  const mutation = useCreateLead();

  const onSubmit = (values: BusinessLeadFormValues) => {
    mutation.mutate(values, {
      onSuccess: () => reset(),
    });
  };

  if (mutation.isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-card sm:p-10"
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-bold text-primary-900">¡Solicitud enviada!</h3>
        <p className="max-w-md text-ink-soft">
          Gracias por tu interés en trabajar con nosotros. Nuestro equipo comercial te contactará
          muy pronto.
        </p>
        <Button variant="outline" onClick={() => mutation.reset()}>
          Enviar otra solicitud
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Nombre completo"
          placeholder="Tu nombre"
          required
          autoComplete="name"
          error={errors.nombre?.message}
          {...register('nombre')}
        />
        <Input
          label="Nombre del negocio"
          placeholder="Mi tienda / supermercado"
          required
          error={errors.negocio?.message}
          {...register('negocio')}
        />
        <Select
          label="Ciudad"
          placeholder="Selecciona tu ciudad"
          required
          options={CITY_OPTIONS}
          error={errors.ciudad?.message}
          {...register('ciudad')}
        />
        <Select
          label="Tipo de negocio"
          placeholder="Selecciona una opción"
          required
          options={BUSINESS_TYPE_OPTIONS}
          error={errors.tipo_negocio?.message}
          {...register('tipo_negocio')}
        />
        <Input
          label="Teléfono / WhatsApp"
          type="tel"
          placeholder="300 000 0000"
          required
          autoComplete="tel"
          error={errors.telefono?.message}
          {...register('telefono')}
        />
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="correo@ejemplo.com"
          required
          autoComplete="email"
          error={errors.correo?.message}
          {...register('correo')}
        />
      </div>

      <Textarea
        label="Mensaje (opcional)"
        placeholder="Cuéntanos qué productos te interesan o cómo podemos ayudarte."
        error={errors.mensaje?.message}
        {...register('mensaje')}
      />

      {mutation.isError && (
        <div
          className="flex items-start gap-2 rounded-xl bg-secondary/10 p-3 text-sm text-secondary-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{mutation.error.message}</span>
        </div>
      )}

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={mutation.isPending}
          leftIcon={<Send className="h-4 w-4" aria-hidden="true" />}
        >
          Enviar solicitud
        </Button>
        <a
          href={buildWhatsAppLink(WHATSAPP_BUSINESS_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-primary/20 px-6 font-display text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      <p className="text-center text-xs text-ink-muted">
        Al enviar aceptas que te contactemos con fines comerciales.
      </p>
    </form>
  );
}

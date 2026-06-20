import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Button, Input, Textarea } from '@/shared/ui';
import { contactSchema, type ContactFormValues } from '../schema';
import { useCreateContactMessage } from '../hooks/useCreateContactMessage';

/**
 * Formulario de contacto general.
 * Validación con Zod + RHF; envío vía `useCreateContactMessage` →
 * `contactService` → Supabase, con degradación elegante.
 */
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const mutation = useCreateContactMessage();

  const onSubmit = (values: ContactFormValues) => {
    mutation.mutate(
      { ...values, telefono: values.telefono || undefined },
      { onSuccess: () => reset() },
    );
  };

  if (mutation.isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-card"
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-bold text-primary-900">¡Mensaje enviado!</h3>
        <p className="max-w-md text-ink-soft">Gracias por escribirnos. Te responderemos muy pronto.</p>
        <Button variant="outline" onClick={() => mutation.reset()}>
          Enviar otro mensaje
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
      <Input
        label="Nombre"
        placeholder="Tu nombre"
        required
        autoComplete="name"
        error={errors.nombre?.message}
        {...register('nombre')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="correo@ejemplo.com"
          required
          autoComplete="email"
          error={errors.correo?.message}
          {...register('correo')}
        />
        <Input
          label="Teléfono (opcional)"
          type="tel"
          placeholder="300 000 0000"
          autoComplete="tel"
          error={errors.telefono?.message}
          {...register('telefono')}
        />
      </div>
      <Textarea
        label="Mensaje"
        placeholder="¿En qué podemos ayudarte?"
        rows={5}
        required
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

      <Button
        type="submit"
        size="lg"
        fullWidth
        isLoading={mutation.isPending}
        leftIcon={<Send className="h-4 w-4" aria-hidden="true" />}
      >
        Enviar mensaje
      </Button>
    </form>
  );
}

import { useMutation } from '@tanstack/react-query';
import { contactService, type CreateContactInput } from '@/services/contactService';

/** Mutación para enviar un mensaje de contacto general. */
export function useCreateContactMessage() {
  return useMutation({
    mutationFn: async (input: CreateContactInput) => {
      const result = await contactService.createMessage(input);
      if (!result.success) {
        throw new Error(result.error.message);
      }
      return result.data;
    },
  });
}

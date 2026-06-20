import { useMutation } from '@tanstack/react-query';
import { leadsService, type CreateLeadInput } from '@/services/leadsService';

/**
 * Mutación para registrar un lead comercial.
 * El servicio devuelve un `ServiceResult`; aquí lo convertimos en éxito/throw
 * para que TanStack Query gestione los estados (isPending, isSuccess, isError).
 */
export function useCreateLead() {
  return useMutation({
    mutationFn: async (input: CreateLeadInput) => {
      const result = await leadsService.createLead(input);
      if (!result.success) {
        throw new Error(result.error.message);
      }
      return result.data;
    },
  });
}

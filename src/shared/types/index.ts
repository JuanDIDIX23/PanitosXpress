/** Tipos compartidos entre dominios. */

/**
 * Resultado uniforme de una operación de servicio (acceso a datos).
 * Evita lanzar excepciones a la UI y permite manejar estados de forma explícita.
 */
export type ServiceResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: ServiceError };

export type ServiceErrorCode = 'not_configured' | 'validation' | 'network' | 'unknown';

export interface ServiceError {
  code: ServiceErrorCode;
  message: string;
}

export function ok<T>(data: T): ServiceResult<T> {
  return { success: true, data };
}

export function fail(code: ServiceErrorCode, message: string): ServiceResult<never> {
  return { success: false, error: { code, message } };
}

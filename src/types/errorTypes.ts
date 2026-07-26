/**
 * Define os tipos e constantes relacionados à validação de formulários.
 * Centraliza os tipos de erro e as estruturas utilizadas para representar
 * erros de campos durante a validação.
 */

// ========== TIPOS DE ERRO ==========

export const ERROR_TYPES = {
  REQUIRED: "required",
  TOO_LONG: "too_long",
  TOO_SHORT: "too_short",
  INVALID_VALUE: "invalid_value",
  INVALID_DATE: "invalid_date",
  INCOMPLETE_DATE: "incomplete_date",
  OUT_OF_RANGE: "out_of_range",
  UNKNOWN: "unknown",
} as const;

export type ErrorType =
  (typeof ERROR_TYPES)[keyof typeof ERROR_TYPES];

// ========== INTERFACES ==========

export interface FieldError {
  type: ErrorType;
  message?: string;
}

export interface FormErrors {
  title: FieldError[];
  priority: FieldError[];
  category: FieldError[];
  date: FieldError[];
}
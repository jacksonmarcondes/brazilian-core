import type { MaybeDocument } from './cpf'
import { onlyDigits } from './normalize'

// CEP tem 8 dígitos e NÃO possui dígito verificador — é só formato.
// (O `postalCode` da validation-br valida código de rastreamento dos Correios,
// que é coisa diferente; por isso CEP é tratado aqui.)
const CEP_REGEX = /^\d{5}-?\d{3}$/

/**
 * Valida o formato de um CEP (`00000000` ou `00000-000`).
 *
 * @example
 * isCEP('01001-000') // true
 * isCEP('01001000')  // true
 * isCEP('0100100')   // false
 */
export function isCEP(value: MaybeDocument): boolean {
  if (value === null || value === undefined) return false
  return CEP_REGEX.test(String(value).trim())
}

/**
 * Formata um CEP aplicando a máscara `00000-000`.
 * Entradas que não tenham 8 dígitos são retornadas como recebidas.
 */
export function formatCEP(value: string | number): string {
  const digits = onlyDigits(String(value))
  if (digits.length !== 8) return String(value)
  return `${digits.slice(0, 5)}-${digits.slice(5)}`
}

import { onlyDigits } from './normalize'
import { fakeCPFRaw, maskCPF, validateCPF } from './validation-br'

/** Valor aceito pelos validadores: string, número ou nulo/indefinido. */
export type MaybeDocument = string | number | null | undefined

/**
 * Valida um CPF (com ou sem máscara).
 *
 * @example
 * isCPF('529.982.247-25') // true
 * isCPF('52998224725')    // true
 * isCPF('529.982.247-24') // false
 */
export function isCPF(value: MaybeDocument): boolean {
  if (value === null || value === undefined) return false
  const digits = onlyDigits(String(value))
  if (digits.length !== 11) return false
  try {
    return validateCPF(digits)
  } catch {
    return false
  }
}

/**
 * Formata um CPF aplicando a máscara `000.000.000-00`.
 * Aceita o valor com ou sem máscara; entradas inesperadas são retornadas como recebidas.
 */
export function formatCPF(value: string | number): string {
  const digits = onlyDigits(String(value))
  try {
    return maskCPF(digits)
  } catch {
    return digits
  }
}

export interface FakeCPFOptions {
  /** Retorna o CPF já com máscara (`000.000.000-00`). Padrão: `false`. */
  masked?: boolean
}

/** Gera um CPF válido aleatório (útil para seeds, testes e fixtures). */
export function fakeCPF(options: FakeCPFOptions = {}): string {
  return fakeCPFRaw(options.masked ?? false)
}

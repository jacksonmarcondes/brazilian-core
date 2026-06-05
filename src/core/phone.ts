import type { MaybeDocument } from './cpf'
import { onlyDigits } from './normalize'

/**
 * Remove o DDI `+55` opcional, retornando apenas o número nacional
 * (DDD + assinante: 10 dígitos para fixo, 11 para celular).
 */
function stripCountryCode(digits: string): string {
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    return digits.slice(2)
  }
  return digits
}

/**
 * Valida um telefone brasileiro (fixo ou celular, com ou sem DDD/DDI e máscara).
 *
 * Regras:
 * - DDD entre 11 e 99;
 * - celular: 11 dígitos, com o nono dígito igual a `9`;
 * - fixo: 10 dígitos, com o primeiro dígito do assinante entre 2 e 5.
 *
 * @example
 * isPhone('(11) 98765-4321') // true (celular)
 * isPhone('11 3456-7890')    // true (fixo)
 * isPhone('+55 11 98765-4321')// true
 */
export function isPhone(value: MaybeDocument): boolean {
  if (value === null || value === undefined) return false
  const national = stripCountryCode(onlyDigits(String(value)))
  if (national.length !== 10 && national.length !== 11) return false
  if (Number(national.slice(0, 2)) < 11) return false
  if (national.length === 11) return national[2] === '9'
  return ['2', '3', '4', '5'].includes(national[2])
}

/**
 * Formata um telefone brasileiro:
 * - celular: `(00) 00000-0000`;
 * - fixo: `(00) 0000-0000`;
 * - prefixa `+55 ` quando o DDI estiver presente.
 *
 * Entradas com tamanho inesperado são retornadas como recebidas.
 */
export function formatPhone(value: string | number): string {
  const digits = onlyDigits(String(value))
  const national = stripCountryCode(digits)
  const prefix = national !== digits ? '+55 ' : ''
  if (national.length === 11) {
    return `${prefix}(${national.slice(0, 2)}) ${national.slice(2, 7)}-${national.slice(7)}`
  }
  if (national.length === 10) {
    return `${prefix}(${national.slice(0, 2)}) ${national.slice(2, 6)}-${national.slice(6)}`
  }
  return String(value)
}

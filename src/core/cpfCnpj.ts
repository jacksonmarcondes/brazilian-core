import { isCNPJ } from './cnpj'
import { isCPF, type MaybeDocument } from './cpf'
import { onlyAlphanumeric } from './normalize'

/**
 * Valida um valor que pode ser CPF (11 dígitos) ou CNPJ (14 caracteres).
 * Decide pelo tamanho após remover a máscara.
 *
 * @example
 * isCPFOrCNPJ('529.982.247-25')      // true (CPF)
 * isCPFOrCNPJ('11.222.333/0001-81')  // true (CNPJ)
 */
export function isCPFOrCNPJ(value: MaybeDocument): boolean {
  if (value === null || value === undefined) return false
  const clean = onlyAlphanumeric(String(value))
  if (clean.length === 11) return isCPF(value)
  if (clean.length === 14) return isCNPJ(value)
  return false
}

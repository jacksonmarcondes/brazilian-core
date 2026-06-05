import type { MaybeDocument } from './cpf'
import { onlyAlphanumeric } from './normalize'
import { fakeCNPJRaw, maskCNPJ, validateCNPJ } from './validation-br'

/**
 * Normaliza um CNPJ: remove a máscara e força maiúsculas.
 * O CNPJ alfanumérico (obrigatório a partir de 2026) usa letras maiúsculas nas
 * 12 primeiras posições; o cálculo do dígito verificador depende disso.
 */
const normalizeCNPJ = (value: string | number): string =>
  onlyAlphanumeric(String(value)).toUpperCase()

/**
 * Valida um CNPJ numérico ou alfanumérico (com ou sem máscara).
 *
 * @example
 * isCNPJ('11.222.333/0001-81') // true
 * isCNPJ('12ABC34501DE35')     // true  (alfanumérico)
 */
export function isCNPJ(value: MaybeDocument): boolean {
  if (value === null || value === undefined) return false
  const clean = normalizeCNPJ(value)
  if (clean.length !== 14) return false
  try {
    return validateCNPJ(clean)
  } catch {
    return false
  }
}

/**
 * Formata um CNPJ aplicando a máscara `00.000.000/0000-00`
 * (funciona também para o formato alfanumérico: `12.ABC.345/01DE-35`).
 */
export function formatCNPJ(value: string | number): string {
  const clean = normalizeCNPJ(value)
  try {
    return maskCNPJ(clean)
  } catch {
    return clean
  }
}

export interface FakeCNPJOptions {
  /** Gera um CNPJ alfanumérico (letras + dígitos). Padrão: `false` (apenas dígitos). */
  alphanumeric?: boolean
  /** Retorna o CNPJ já com máscara. Padrão: `false`. */
  masked?: boolean
}

/** Gera um CNPJ válido aleatório (numérico ou alfanumérico). */
export function fakeCNPJ(options: FakeCNPJOptions = {}): string {
  return fakeCNPJRaw({
    alphanumeric: options.alphanumeric ?? false,
    withMask: options.masked ?? false,
  })
}

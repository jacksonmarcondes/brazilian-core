/**
 * Formata um número como moeda brasileira (BRL) usando `Intl.NumberFormat`.
 *
 * @example
 * formatBRL(1234.56) // 'R$ 1.234,56'
 */
export function formatBRL(value: number, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    ...options,
  }).format(value)
}

/**
 * Converte uma string de moeda brasileira em número.
 * Aceita os formatos `R$ 1.234,56`, `1.234,56`, `1234,56` e negativos.
 * Retorna `NaN` quando não for possível interpretar o valor.
 *
 * @example
 * parseBRL('R$ 1.234,56') // 1234.56
 * parseBRL('-R$ 5,00')    // -5
 */
export function parseBRL(value: string | number): number {
  if (typeof value === 'number') return value
  const normalized = value
    .replace(/\s/g, '')
    .replace(/r\$/i, '')
    .replace(/\./g, '')
    .replace(',', '.')
    .replace(/[^\d.-]/g, '')
  if (normalized === '' || normalized === '-' || normalized === '.') return NaN
  return Number(normalized)
}

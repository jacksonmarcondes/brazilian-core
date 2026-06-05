/** Remove tudo que não for dígito (0-9). */
export const onlyDigits = (value: string): string => value.replace(/\D/g, '')

/**
 * Remove tudo que não for letra ou dígito (mantém A-Z, a-z, 0-9).
 * Usado pelo CNPJ alfanumérico, que pode conter letras nas 12 primeiras posições.
 */
export const onlyAlphanumeric = (value: string): string => value.replace(/[^0-9A-Za-z]/g, '')

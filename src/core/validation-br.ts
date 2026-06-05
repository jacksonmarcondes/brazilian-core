/**
 * Único ponto de integração com a biblioteca `validation-br`.
 *
 * Todo o restante do pacote (core público e adapters) consome APENAS as funções
 * abaixo — nunca `validation-br` diretamente. Assim o motor de validação pode ser
 * trocado no futuro sem quebrar a API pública.
 *
 * Os submódulos são importados com extensão `.js` explícita para resolver
 * corretamente em ESM nativo (a `validation-br` não declara o campo `exports`).
 */
import * as cpf from 'validation-br/dist/cpf.js'
import * as cnpj from 'validation-br/dist/cnpj.js'

export const validateCPF = (value: string): boolean => cpf.validate(value)
export const maskCPF = (value: string): string => cpf.mask(value)
export const fakeCPFRaw = (withMask: boolean): string => cpf.fake(withMask)

export const validateCNPJ = (value: string): boolean => cnpj.validate(value)
export const maskCNPJ = (value: string): string => cnpj.mask(value)
export const fakeCNPJRaw = (options: { alphanumeric?: boolean; withMask?: boolean }): string =>
  cnpj.fake(options)

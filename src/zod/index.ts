import { z } from 'zod'
import { isCEP, isCNPJ, isCPF, isCPFOrCNPJ, isPhone } from '../core'

/** Mensagens de erro padrão em pt-BR usadas pelos helpers Zod. */
export const defaultMessages = {
  cpf: 'CPF inválido',
  cnpj: 'CNPJ inválido',
  cpfOrCnpj: 'CPF ou CNPJ inválido',
  cep: 'CEP inválido',
  phone: 'Telefone inválido',
} as const

/**
 * Refinement de CPF para compor com `z.string()`.
 *
 * @example
 * const schema = z.object({ cpf: cpf() })
 * schema.parse({ cpf: '529.982.247-25' })
 */
export const cpf = (message: string = defaultMessages.cpf): z.ZodType<string> =>
  z.string().refine(isCPF, { message })

/** Refinement de CNPJ (numérico ou alfanumérico) para compor com `z.string()`. */
export const cnpj = (message: string = defaultMessages.cnpj): z.ZodType<string> =>
  z.string().refine(isCNPJ, { message })

/** Refinement que aceita CPF ou CNPJ. */
export const cpfOrCnpj = (message: string = defaultMessages.cpfOrCnpj): z.ZodType<string> =>
  z.string().refine(isCPFOrCNPJ, { message })

/** Refinement de CEP para compor com `z.string()`. */
export const cep = (message: string = defaultMessages.cep): z.ZodType<string> =>
  z.string().refine(isCEP, { message })

/** Refinement de telefone brasileiro para compor com `z.string()`. */
export const phone = (message: string = defaultMessages.phone): z.ZodType<string> =>
  z.string().refine(isPhone, { message })

import { registerDecorator, type ValidationOptions } from 'class-validator'
import { isCEP, isCNPJ, isCPF, isCPFOrCNPJ, isPhone } from '../core'

type StringValidator = (value: string) => boolean

/** Fábrica de decorators baseados em `registerDecorator` da class-validator. */
function createDecorator(name: string, validator: StringValidator, defaultMessage: string) {
  return (validationOptions?: ValidationOptions): PropertyDecorator =>
    (target: object, propertyName: string | symbol): void => {
      registerDecorator({
        name,
        target: target.constructor,
        propertyName: propertyName as string,
        options: validationOptions,
        validator: {
          validate: (value: unknown) => typeof value === 'string' && validator(value),
          defaultMessage: () => defaultMessage,
        },
      })
    }
}

/** Valida que a propriedade é um CPF válido. Mensagem padrão: "CPF inválido". */
export const IsCPF = createDecorator('isCPF', isCPF, 'CPF inválido')

/** Valida que a propriedade é um CNPJ (numérico ou alfanumérico) válido. */
export const IsCNPJ = createDecorator('isCNPJ', isCNPJ, 'CNPJ inválido')

/** Valida que a propriedade é um CPF ou CNPJ válido. */
export const IsCPFOrCNPJ = createDecorator('isCPFOrCNPJ', isCPFOrCNPJ, 'CPF ou CNPJ inválido')

/** Valida que a propriedade é um CEP válido. */
export const IsCEP = createDecorator('isCEP', isCEP, 'CEP inválido')

/** Valida que a propriedade é um telefone brasileiro válido. */
export const IsPhone = createDecorator('isPhone', isPhone, 'Telefone inválido')

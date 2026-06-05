import { BadRequestException, Injectable, type PipeTransform } from '@nestjs/common'
import { isCEP, isCNPJ, isCPF, isCPFOrCNPJ, isPhone, onlyAlphanumeric, onlyDigits } from '../core'

/**
 * Base dos pipes: limpa a máscara da entrada e valida o resultado,
 * lançando `BadRequestException` (HTTP 400) quando o valor for inválido.
 */
abstract class CleanAndValidatePipe implements PipeTransform<unknown, string> {
  protected abstract readonly label: string
  protected abstract clean(value: string): string
  protected abstract validate(value: string): boolean

  transform(value: unknown): string {
    const cleaned = this.clean(String(value ?? ''))
    if (!this.validate(cleaned)) {
      throw new BadRequestException(`${this.label} inválido`)
    }
    return cleaned
  }
}

/** Pipe que limpa a máscara do CPF e valida, retornando apenas os dígitos. */
@Injectable()
export class CpfPipe extends CleanAndValidatePipe {
  protected readonly label = 'CPF'
  protected clean(value: string): string {
    return onlyDigits(value)
  }
  protected validate(value: string): boolean {
    return isCPF(value)
  }
}

/** Pipe que limpa a máscara do CNPJ (numérico/alfanumérico) e valida. */
@Injectable()
export class CnpjPipe extends CleanAndValidatePipe {
  protected readonly label = 'CNPJ'
  protected clean(value: string): string {
    return onlyAlphanumeric(value).toUpperCase()
  }
  protected validate(value: string): boolean {
    return isCNPJ(value)
  }
}

/** Pipe que aceita CPF ou CNPJ, limpando a máscara e validando. */
@Injectable()
export class CpfCnpjPipe extends CleanAndValidatePipe {
  protected readonly label = 'CPF ou CNPJ'
  protected clean(value: string): string {
    return onlyAlphanumeric(value).toUpperCase()
  }
  protected validate(value: string): boolean {
    return isCPFOrCNPJ(value)
  }
}

/** Pipe que limpa a máscara do CEP e valida, retornando apenas os dígitos. */
@Injectable()
export class CepPipe extends CleanAndValidatePipe {
  protected readonly label = 'CEP'
  protected clean(value: string): string {
    return onlyDigits(value)
  }
  protected validate(value: string): boolean {
    return isCEP(value)
  }
}

/** Pipe que limpa a máscara do telefone e valida, retornando apenas os dígitos. */
@Injectable()
export class PhonePipe extends CleanAndValidatePipe {
  protected readonly label = 'Telefone'
  protected clean(value: string): string {
    return onlyDigits(value)
  }
  protected validate(value: string): boolean {
    return isPhone(value)
  }
}

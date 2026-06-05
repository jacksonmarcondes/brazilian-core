import { BadRequestException } from '@nestjs/common'
import { describe, expect, it } from 'vitest'
import { CepPipe, CnpjPipe, CpfCnpjPipe, CpfPipe, PhonePipe } from '../src/nestjs'

describe('pipes NestJS', () => {
  it('CpfPipe limpa a máscara e retorna dígitos', () => {
    expect(new CpfPipe().transform('529.982.247-25')).toBe('52998224725')
  })

  it('CpfPipe lança BadRequestException para CPF inválido', () => {
    expect(() => new CpfPipe().transform('123')).toThrow(BadRequestException)
  })

  it('CnpjPipe limpa a máscara de CNPJ alfanumérico e normaliza maiúsculas', () => {
    expect(new CnpjPipe().transform('12.abc.345/01de-35')).toBe('12ABC34501DE35')
  })

  it('CpfCnpjPipe aceita CPF e CNPJ', () => {
    expect(new CpfCnpjPipe().transform('529.982.247-25')).toBe('52998224725')
    expect(new CpfCnpjPipe().transform('11.222.333/0001-81')).toBe('11222333000181')
  })

  it('CepPipe retorna o CEP só com dígitos', () => {
    expect(new CepPipe().transform('01001-000')).toBe('01001000')
  })

  it('PhonePipe retorna o telefone só com dígitos', () => {
    expect(new PhonePipe().transform('(11) 98765-4321')).toBe('11987654321')
  })

  it('PhonePipe lança BadRequestException para telefone inválido', () => {
    expect(() => new PhonePipe().transform('123')).toThrow(BadRequestException)
  })

  it('lança BadRequestException quando o valor é nulo/indefinido', () => {
    expect(() => new CpfPipe().transform(undefined)).toThrow(BadRequestException)
    expect(() => new CepPipe().transform(null)).toThrow(BadRequestException)
  })
})

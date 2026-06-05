import { describe, expect, it } from 'vitest'
import { isCPFOrCNPJ } from '../../src/core'

describe('isCPFOrCNPJ', () => {
  it('aceita CPF válido', () => {
    expect(isCPFOrCNPJ('529.982.247-25')).toBe(true)
  })

  it('aceita CNPJ numérico válido', () => {
    expect(isCPFOrCNPJ('11.222.333/0001-81')).toBe(true)
  })

  it('aceita CNPJ alfanumérico válido', () => {
    expect(isCPFOrCNPJ('12ABC34501DE35')).toBe(true)
  })

  it('rejeita CPF inválido', () => {
    expect(isCPFOrCNPJ('52998224724')).toBe(false)
  })

  it('rejeita tamanho fora de 11/14 e nulo', () => {
    expect(isCPFOrCNPJ('123456789')).toBe(false)
    expect(isCPFOrCNPJ(null)).toBe(false)
    expect(isCPFOrCNPJ(undefined)).toBe(false)
  })
})

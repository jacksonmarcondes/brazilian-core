import { describe, expect, it } from 'vitest'
import { formatCEP, isCEP } from '../../src/core'

describe('isCEP', () => {
  it('aceita CEP sem máscara', () => {
    expect(isCEP('01001000')).toBe(true)
  })

  it('aceita CEP com máscara', () => {
    expect(isCEP('01001-000')).toBe(true)
  })

  it('rejeita tamanho inválido e nulo', () => {
    expect(isCEP('0100100')).toBe(false)
    expect(isCEP('010010000')).toBe(false)
    expect(isCEP('01001_000')).toBe(false)
    expect(isCEP(null)).toBe(false)
    expect(isCEP(undefined)).toBe(false)
  })
})

describe('formatCEP', () => {
  it('aplica a máscara em 8 dígitos', () => {
    expect(formatCEP('01001000')).toBe('01001-000')
  })

  it('é idempotente para valor já mascarado', () => {
    expect(formatCEP('01001-000')).toBe('01001-000')
  })

  it('retorna a entrada quando não há 8 dígitos', () => {
    expect(formatCEP('123')).toBe('123')
  })
})

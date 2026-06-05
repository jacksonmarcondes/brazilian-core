import { describe, expect, it } from 'vitest'
import { fakeCPF, formatCPF, isCPF } from '../../src/core'

describe('isCPF', () => {
  it('valida CPF correto sem máscara', () => {
    expect(isCPF('52998224725')).toBe(true)
  })

  it('valida CPF correto com máscara', () => {
    expect(isCPF('529.982.247-25')).toBe(true)
  })

  it('rejeita dígito verificador incorreto', () => {
    expect(isCPF('52998224724')).toBe(false)
  })

  it('rejeita sequências repetidas', () => {
    expect(isCPF('111.111.111-11')).toBe(false)
  })

  it('rejeita tamanho inválido, vazio e nulo', () => {
    expect(isCPF('123')).toBe(false)
    expect(isCPF('')).toBe(false)
    expect(isCPF(null)).toBe(false)
    expect(isCPF(undefined)).toBe(false)
  })
})

describe('formatCPF', () => {
  it('aplica a máscara em 11 dígitos', () => {
    expect(formatCPF('52998224725')).toBe('529.982.247-25')
  })

  it('é idempotente para valor já mascarado', () => {
    expect(formatCPF('529.982.247-25')).toBe('529.982.247-25')
  })
})

describe('fakeCPF', () => {
  it('gera CPF válido sem máscara por padrão', () => {
    const value = fakeCPF()
    expect(value).toMatch(/^\d{11}$/)
    expect(isCPF(value)).toBe(true)
  })

  it('gera CPF válido com máscara quando solicitado', () => {
    const value = fakeCPF({ masked: true })
    expect(value).toMatch(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)
    expect(isCPF(value)).toBe(true)
  })
})

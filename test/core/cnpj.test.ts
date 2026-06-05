import { describe, expect, it } from 'vitest'
import { fakeCNPJ, formatCNPJ, isCNPJ } from '../../src/core'

describe('isCNPJ', () => {
  it('valida CNPJ numérico sem máscara', () => {
    expect(isCNPJ('11222333000181')).toBe(true)
  })

  it('valida CNPJ numérico com máscara', () => {
    expect(isCNPJ('11.222.333/0001-81')).toBe(true)
  })

  it('valida CNPJ alfanumérico sem máscara', () => {
    expect(isCNPJ('12ABC34501DE35')).toBe(true)
  })

  it('valida CNPJ alfanumérico com máscara', () => {
    expect(isCNPJ('12.ABC.345/01DE-35')).toBe(true)
  })

  it('aceita CNPJ alfanumérico em minúsculas (normaliza para maiúsculas)', () => {
    expect(isCNPJ('12abc34501de35')).toBe(true)
  })

  it('rejeita dígito verificador incorreto', () => {
    expect(isCNPJ('11222333000180')).toBe(false)
  })

  it('rejeita tamanho inválido, vazio e nulo', () => {
    expect(isCNPJ('123')).toBe(false)
    expect(isCNPJ('')).toBe(false)
    expect(isCNPJ(null)).toBe(false)
    expect(isCNPJ(undefined)).toBe(false)
  })
})

describe('formatCNPJ', () => {
  it('aplica a máscara em CNPJ numérico', () => {
    expect(formatCNPJ('11222333000181')).toBe('11.222.333/0001-81')
  })

  it('aplica a máscara em CNPJ alfanumérico', () => {
    expect(formatCNPJ('12ABC34501DE35')).toBe('12.ABC.345/01DE-35')
  })
})

describe('fakeCNPJ', () => {
  it('gera CNPJ numérico válido por padrão', () => {
    const value = fakeCNPJ()
    expect(value).toMatch(/^\d{14}$/)
    expect(isCNPJ(value)).toBe(true)
  })

  it('gera CNPJ alfanumérico válido quando solicitado', () => {
    const value = fakeCNPJ({ alphanumeric: true })
    expect(value).toMatch(/^[0-9A-Z]{12}\d{2}$/)
    expect(isCNPJ(value)).toBe(true)
  })

  it('gera CNPJ com máscara quando solicitado', () => {
    const value = fakeCNPJ({ masked: true })
    expect(value).toMatch(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/)
    expect(isCNPJ(value)).toBe(true)
  })
})

import { describe, expect, it } from 'vitest'
import { formatBRL, parseBRL } from '../../src/core'

// Usa   (espaço inquebrável) porque é o separador que o Intl emite entre "R$" e o número.
const nbsp = ' '

describe('formatBRL', () => {
  it('formata valor positivo', () => {
    expect(formatBRL(1234.56)).toBe(`R$${nbsp}1.234,56`)
  })

  it('formata zero', () => {
    expect(formatBRL(0)).toBe(`R$${nbsp}0,00`)
  })

  it('aceita opções do Intl.NumberFormat', () => {
    expect(formatBRL(1234.5, { minimumFractionDigits: 0, maximumFractionDigits: 0 })).toBe(
      `R$${nbsp}1.235`,
    )
  })
})

describe('parseBRL', () => {
  it('converte string com símbolo e separadores', () => {
    expect(parseBRL('R$ 1.234,56')).toBe(1234.56)
  })

  it('converte string sem símbolo', () => {
    expect(parseBRL('1.234,56')).toBe(1234.56)
  })

  it('converte valor negativo', () => {
    expect(parseBRL('-R$ 5,00')).toBe(-5)
  })

  it('repassa números sem alteração', () => {
    expect(parseBRL(42.5)).toBe(42.5)
  })

  it('retorna NaN para entrada não numérica', () => {
    expect(parseBRL('abc')).toBeNaN()
    expect(parseBRL('')).toBeNaN()
  })
})

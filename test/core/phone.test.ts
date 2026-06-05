import { describe, expect, it } from 'vitest'
import { formatPhone, isPhone } from '../../src/core'

describe('isPhone', () => {
  it('aceita celular com máscara', () => {
    expect(isPhone('(11) 98765-4321')).toBe(true)
  })

  it('aceita celular sem máscara', () => {
    expect(isPhone('11987654321')).toBe(true)
  })

  it('aceita fixo', () => {
    expect(isPhone('(11) 3456-7890')).toBe(true)
  })

  it('aceita número com DDI +55', () => {
    expect(isPhone('+55 11 98765-4321')).toBe(true)
  })

  it('rejeita celular sem o nono dígito 9', () => {
    expect(isPhone('11887654321')).toBe(false)
  })

  it('rejeita DDD inválido', () => {
    expect(isPhone('01987654321')).toBe(false)
  })

  it('rejeita tamanho inválido e nulo', () => {
    expect(isPhone('123')).toBe(false)
    expect(isPhone(null)).toBe(false)
    expect(isPhone(undefined)).toBe(false)
  })
})

describe('formatPhone', () => {
  it('formata celular', () => {
    expect(formatPhone('11987654321')).toBe('(11) 98765-4321')
  })

  it('formata fixo', () => {
    expect(formatPhone('1134567890')).toBe('(11) 3456-7890')
  })

  it('prefixa +55 quando há DDI', () => {
    expect(formatPhone('5511987654321')).toBe('+55 (11) 98765-4321')
  })

  it('retorna a entrada quando o tamanho é inesperado', () => {
    expect(formatPhone('123')).toBe('123')
  })
})

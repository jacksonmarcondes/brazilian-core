import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { cep, cnpj, cpf, cpfOrCnpj, phone } from '../src/zod'

describe('helpers Zod', () => {
  it('cpf() aceita válido e rejeita inválido com mensagem pt-BR', () => {
    expect(cpf().safeParse('529.982.247-25').success).toBe(true)
    const result = cpf().safeParse('123')
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('CPF inválido')
    }
  })

  it('cpf() aceita mensagem customizada', () => {
    const result = cpf('Documento inválido').safeParse('123')
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Documento inválido')
    }
  })

  it('cnpj() valida numérico e alfanumérico', () => {
    expect(cnpj().safeParse('11.222.333/0001-81').success).toBe(true)
    expect(cnpj().safeParse('12ABC34501DE35').success).toBe(true)
    expect(cnpj().safeParse('123').success).toBe(false)
  })

  it('cpfOrCnpj() aceita ambos', () => {
    expect(cpfOrCnpj().safeParse('529.982.247-25').success).toBe(true)
    expect(cpfOrCnpj().safeParse('11.222.333/0001-81').success).toBe(true)
  })

  it('cep() e phone() funcionam dentro de um z.object', () => {
    const schema = z.object({ cep: cep(), phone: phone() })
    expect(schema.safeParse({ cep: '01001-000', phone: '(11) 98765-4321' }).success).toBe(true)
    expect(schema.safeParse({ cep: '123', phone: '(11) 98765-4321' }).success).toBe(false)
  })
})

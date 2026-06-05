import { validate } from 'class-validator'
import { describe, expect, it } from 'vitest'
import { IsCEP, IsCNPJ, IsCPF, IsCPFOrCNPJ, IsPhone } from '../src/class-validator'

class Pessoa {
  @IsCPF()
  cpf!: string

  @IsCNPJ()
  cnpj!: string

  @IsCPFOrCNPJ()
  documento!: string

  @IsCEP()
  cep!: string

  @IsPhone()
  telefone!: string
}

function build(overrides: Partial<Pessoa>): Pessoa {
  const p = new Pessoa()
  p.cpf = '529.982.247-25'
  p.cnpj = '12ABC34501DE35'
  p.documento = '11.222.333/0001-81'
  p.cep = '01001-000'
  p.telefone = '(11) 98765-4321'
  Object.assign(p, overrides)
  return p
}

describe('decorators class-validator', () => {
  it('não acusa erro quando todos os campos são válidos', async () => {
    const errors = await validate(build({}))
    expect(errors).toHaveLength(0)
  })

  it('acusa CPF inválido com mensagem pt-BR', async () => {
    const errors = await validate(build({ cpf: '123' }))
    expect(errors).toHaveLength(1)
    expect(errors[0].constraints?.isCPF).toBe('CPF inválido')
  })

  it('acusa CNPJ inválido com mensagem pt-BR', async () => {
    const errors = await validate(build({ cnpj: '123' }))
    expect(errors).toHaveLength(1)
    expect(errors[0].constraints?.isCNPJ).toBe('CNPJ inválido')
  })

  it('respeita mensagem customizada', async () => {
    class ComMensagem {
      @IsCPF({ message: 'CPF do cliente inválido' })
      cpf!: string
    }
    const obj = new ComMensagem()
    obj.cpf = '123'
    const errors = await validate(obj)
    expect(errors[0].constraints?.isCPF).toBe('CPF do cliente inválido')
  })
})

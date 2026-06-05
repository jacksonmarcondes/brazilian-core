# Contribuindo

Obrigado por contribuir com o `brazilian-core`! 🇧🇷

## Setup

```bash
npm install
```

## Fluxo de trabalho

1. Crie uma branch a partir da `main`.
2. Implemente a mudança seguindo os padrões do projeto (TypeScript estrito).
3. Garanta que tudo passa:

   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

4. **Adicione um changeset** descrevendo a mudança:

   ```bash
   npm run changeset
   ```

   Escolha o bump ([SemVer](https://semver.org/lang/pt-BR/)): `patch` (correção),
   `minor` (nova feature retrocompatível) ou `major` (quebra de compatibilidade).
   Commite o arquivo gerado em `.changeset/` junto com o código.

5. Abra o Pull Request. O CI roda typecheck, lint, testes (com cobertura) e build.

## Arquitetura

- `src/core/` — API pública do core. O arquivo `src/core/validation-br.ts` é o
  **único** ponto que importa a `validation-br`; todo o resto consome só o core.
  Não reimplemente algoritmos de dígito verificador — delegue à `validation-br`.
- `src/zod/`, `src/class-validator/`, `src/nestjs/` — adapters de framework.
  Consomem **apenas** o core interno, nunca a `validation-br` diretamente.

## Release

A publicação no npm é automatizada via `changesets/action` no workflow de release:
ao mergear na `main`, um PR de versão é aberto; ao mergear esse PR, o pacote é
publicado. Não publique manualmente.

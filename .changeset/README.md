# Changesets

Este diretório é gerenciado pelo [changesets](https://github.com/changesets/changesets).

Para registrar uma alteração que deve aparecer no changelog e gerar um bump de versão:

```bash
npm run changeset
```

Escolha o tipo de bump (patch/minor/major) seguindo [SemVer](https://semver.org/lang/pt-BR/)
e escreva um resumo em pt-BR. O arquivo gerado deve ser commitado junto com a mudança.
O workflow de release consome esses arquivos para versionar e publicar no npm.

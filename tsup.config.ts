import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    zod: 'src/zod/index.ts',
    'class-validator': 'src/class-validator/index.ts',
    nestjs: 'src/nestjs/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  // Cada subpath é um bundle independente (sem code-splitting) para manter o
  // mapa de `exports` previsível. `validation-br` e os peers (zod, class-validator,
  // class-transformer, @nestjs/common) ficam externos automaticamente.
  splitting: false,
})

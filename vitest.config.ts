import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Habilita os decorators legados (class-validator / @nestjs/common) na
  // transpilação dos testes via esbuild.
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
      },
    },
  },
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      // Exclui apenas os barrels de re-export puros (sem lógica). Os adapters
      // (zod/class-validator/nestjs) ficam no relatório por terem lógica própria.
      exclude: ['src/index.ts', 'src/core/index.ts'],
      reporter: ['text', 'html', 'lcov'],
    },
  },
})

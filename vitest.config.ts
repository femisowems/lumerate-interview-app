import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': join(projectRoot, 'src'),
      '@design-system': join(projectRoot, 'src/design-system'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setupVitest.ts'],
    include: ['src/**/*.vitest.ts', 'src/**/*.vitest.tsx'],
  },
})

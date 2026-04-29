import type { StorybookConfig } from '@storybook/react-vite'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-vitest'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(config) {
    const projectRoot = dirname(fileURLToPath(import.meta.url))

    return {
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...(config.resolve?.alias ?? {}),
          '@': join(projectRoot, '../src'),
          '@design-system': join(projectRoot, '../src/design-system'),
        },
      },
    }
  },
}

export default config
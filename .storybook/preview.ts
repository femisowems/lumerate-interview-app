import type { Preview } from '@storybook/react-vite'
import '../src/styles/global.scss'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    actions: {
      argTypesRegex: '^on[A-Z].*',
    },
    controls: {
      expanded: true,
    },
    backgrounds: {
      default: 'Light',
      values: [
        { name: 'Light', value: '#f4f7fb' },
        { name: 'Dark', value: '#0b1020' },
      ],
    },
  },
}

export default preview
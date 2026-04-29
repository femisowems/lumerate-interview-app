import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeProvider, useTheme } from './ThemeProvider'

const meta: Meta<typeof ThemeProvider> = {
  title: 'Design System/Theme',
  component: ThemeProvider,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof ThemeProvider>

function ThemeToggleStory() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: '26rem' }}>
      <strong>Current theme: {theme}</strong>
      <button
        type="button"
        onClick={toggleTheme}
        style={{
          minHeight: '2.75rem',
          border: 0,
          borderRadius: '0.65rem',
          background: '#0a2f63',
          color: '#ffffff',
          fontWeight: 700,
        }}
      >
        Toggle theme
      </button>
    </div>
  )
}

export const Playground: Story = {
  render: () => (
    <ThemeProvider>
      <ThemeToggleStory />
    </ThemeProvider>
  ),
}

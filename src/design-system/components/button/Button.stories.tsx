import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Design System/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Primary action',
    onClick: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Playground: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (button) {
      await userEvent.click(button)
    }
  },
}

export const Variants: Story = {
  render: () => {
    const handleClick = fn()

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Button variant="primary" onClick={handleClick}>
          Primary
        </Button>
        <Button variant="secondary" onClick={handleClick}>
          Secondary
        </Button>
        <Button variant="ghost" onClick={handleClick}>
          Ghost
        </Button>
        <Button variant="danger" onClick={handleClick}>
          Danger
        </Button>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('button')
    for (const button of buttons) {
      await userEvent.click(button)
    }
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Saving changes',
  },
}
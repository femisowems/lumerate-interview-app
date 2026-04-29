import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Design System/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Company name',
    placeholder: 'Enter a company',
    onChange: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Input>

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input')
    if (!input) {
      return
    }

    await userEvent.click(input)
    await userEvent.type(input, 'Lumerate')
  },
}

export const States: Story = {
  render: () => {
    const handleChange = fn()

    return (
      <div style={{ display: 'grid', gap: '1rem', maxWidth: '28rem' }}>
        <Input
          label="Search"
          placeholder="Search accounts"
          helperText="Search across all fields."
          onChange={handleChange}
        />
        <Input label="Invalid" error="This field is required" placeholder="Broken state" onChange={handleChange} />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll('input')
    const firstInput = inputs[0]
    const secondInput = inputs[1]

    if (firstInput) {
      await userEvent.click(firstInput)
      await userEvent.type(firstInput, 'research')
    }

    if (secondInput) {
      await userEvent.click(secondInput)
      await userEvent.type(secondInput, 'broken')
    }
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled input',
    placeholder: 'Cannot edit this field',
    disabled: true,
  },
}

export const ReadOnly: Story = {
  args: {
    label: 'Read-only input',
    value: 'Lumerate Research',
    readOnly: true,
  },
}
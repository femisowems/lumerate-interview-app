import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Select } from './Select'

const options = [
  { value: 'healthcare', label: 'Healthcare', description: 'High-volume regulated accounts' },
  { value: 'fintech', label: 'Fintech', description: 'Payments and banking workflows' },
  { value: 'ai', label: 'AI Software', description: 'Automation and forecasting tools' },
  { value: 'logistics', label: 'Logistics', description: 'Supply chain and operations' },
  {
    value: 'enterprise-risk-and-compliance',
    label: 'Enterprise Risk and Compliance Strategy',
    description: 'A deliberately long label to exercise truncation and popover behavior',
  },
]

const meta: Meta<typeof Select> = {
  title: 'Design System/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Industry',
    placeholder: 'Choose an industry',
    options,
    searchable: true,
    onValueChange: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Select>

function ControlledSelectStory() {
  const [value, setValue] = useState('fintech')

  return (
    <div style={{ maxWidth: '28rem' }}>
      <Select label="Industry" value={value} onValueChange={setValue} options={options} searchable />
    </div>
  )
}

export const Playground: Story = {}

Playground.play = async ({ canvasElement }) => {
  const trigger = canvasElement.querySelector('[role="combobox"]') as HTMLButtonElement | null
  if (!trigger) {
    return
  }

  await userEvent.click(trigger)
  const option = canvasElement.querySelector('[role="option"]') as HTMLButtonElement | null
  if (option) {
    await userEvent.click(option)
  }
}

export const Controlled: Story = {
  render: () => <ControlledSelectStory />,
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[role="combobox"]') as HTMLButtonElement | null
    if (!trigger) {
      return
    }

    await userEvent.click(trigger)
    const search = canvasElement.querySelector('input[type="search"]') as HTMLInputElement | null
    if (search) {
      await userEvent.type(search, 'log')
    }

    const option = canvasElement.querySelector('[role="option"]') as HTMLButtonElement | null
    if (option) {
      await userEvent.click(option)
    }
  },
}

export const LongLabels: Story = {
  args: {
    label: 'Industry',
    placeholder: 'Choose an industry',
    options,
    value: 'enterprise-risk-and-compliance',
  },
}

export const NoResults: Story = {
  args: {
    label: 'Industry',
    placeholder: 'Choose an industry',
    options,
    searchable: true,
    defaultValue: 'healthcare',
  },
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[role="combobox"]') as HTMLButtonElement | null
    if (!trigger) {
      return
    }

    await userEvent.click(trigger)
    const search = canvasElement.querySelector('input[type="search"]') as HTMLInputElement | null
    if (search) {
      await userEvent.clear(search)
      await userEvent.type(search, 'zzzzzz')
    }
  },
}
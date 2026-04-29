import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from './Tag'

const meta: Meta<typeof Tag> = {
  title: 'Design System/Tag',
  component: Tag,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof Tag>

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      <Tag tone="neutral">Neutral</Tag>
      <Tag tone="primary">Primary</Tag>
      <Tag tone="success">Success</Tag>
      <Tag tone="warning">Warning</Tag>
      <Tag tone="danger">Danger</Tag>
    </div>
  ),
}

export const Selected: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      <Tag selected>Selected</Tag>
      <Tag tone="primary" selected>
        Primary selected
      </Tag>
    </div>
  ),
}

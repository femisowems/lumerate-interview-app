import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Badge } from '../badge/Badge'
import { Tabs } from './Tabs'

const meta: Meta<typeof Tabs> = {
  title: 'Design System/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    defaultValue: 'overview',
    onValueChange: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Tabs>

function TabsDemo({ onValueChange }: { onValueChange: (value: string) => void }) {
  const handleValueChange = (value: string) => {
    onValueChange(value)
  }

  return (
    <Tabs defaultValue="overview" onValueChange={handleValueChange} aria-label="Guiding principles tabs">
      <Tabs.List>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="principles">Principles</Tabs.Trigger>
        <Tabs.Trigger value="metrics">Metrics</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Panel value="overview">
        <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '42rem' }}>
          <Badge tone="primary">Editorial research</Badge>
          <h3 style={{ margin: 0 }}>A compact tab pattern for layered content.</h3>
          <p style={{ margin: 0 }}>
            Tabs work well when users need to switch between related views without losing the surrounding context.
          </p>
        </div>
      </Tabs.Panel>

      <Tabs.Panel value="principles">
        <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '42rem' }}>
          <h3 style={{ margin: 0 }}>Focus the most important path first.</h3>
          <p style={{ margin: 0 }}>
            Keep the selected tab obvious, make keyboard navigation predictable, and let the content update in place.
          </p>
        </div>
      </Tabs.Panel>

      <Tabs.Panel value="metrics">
        <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '42rem' }}>
          <h3 style={{ margin: 0 }}>Surface summary data where it matters.</h3>
          <p style={{ margin: 0 }}>
            This panel can show a compact summary, chart, or detail card depending on the product need.
          </p>
        </div>
      </Tabs.Panel>
    </Tabs>
  )
}

export const Playground: Story = {
  render: (args) => <TabsDemo onValueChange={args.onValueChange ?? fn()} />,
  play: async ({ canvasElement }) => {
    const tabs = canvasElement.querySelectorAll('[role="tab"]')

    for (const tab of tabs) {
      await userEvent.click(tab)
    }
  },
}

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="one" orientation="vertical" aria-label="Vertical tabs">
      <Tabs.List style={{ display: 'grid', gap: '0.5rem', borderBottom: 0, borderRight: '1px solid var(--ds-color-border-subtle)' }}>
        <Tabs.Trigger value="one">One</Tabs.Trigger>
        <Tabs.Trigger value="two">Two</Tabs.Trigger>
        <Tabs.Trigger value="three">Three</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="one">First panel</Tabs.Panel>
      <Tabs.Panel value="two">Second panel</Tabs.Panel>
      <Tabs.Panel value="three">Third panel</Tabs.Panel>
    </Tabs>
  ),
}

export const KeyboardNavigation: Story = {
  render: (args) => <TabsDemo onValueChange={args.onValueChange ?? fn()} />,
  play: async ({ canvasElement }) => {
    const tabs = canvasElement.querySelectorAll('[role="tab"]')
    const firstTab = tabs[0] as HTMLButtonElement | undefined

    if (!firstTab) {
      return
    }

    await userEvent.click(firstTab)
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{ArrowLeft}')
    await userEvent.keyboard('{Home}')
  },
}

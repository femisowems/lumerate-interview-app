import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeProvider } from '@design-system'
import { CompanyDashboard } from './CompanyDashboard'

const meta: Meta<typeof CompanyDashboard> = {
  title: 'App/ResearchBriefDashboard',
  component: CompanyDashboard,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof CompanyDashboard>

export const Default: Story = {
  render: () => (
    <ThemeProvider>
      <CompanyDashboard />
    </ThemeProvider>
  ),
}

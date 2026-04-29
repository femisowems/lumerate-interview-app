import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Badge } from '../badge/Badge'
import { Table, type TableSortState } from './Table'

const rows = [
  { name: 'Alpine Labs', industry: 'Biotech', employees: 1840, score: 91 },
  { name: 'Northstar Cloud', industry: 'Infrastructure', employees: 3210, score: 84 },
  { name: 'Orbit Payments', industry: 'Fintech', employees: 920, score: 88 },
]

const meta: Meta<typeof Table> = {
  title: 'Design System/Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    onSortChange: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Table>

function SortableTableStory() {
  const [sortState, setSortState] = useState<TableSortState>({ key: 'score', direction: 'desc' })
  const handleRowClick = fn()

  return (
    <Table columns={4} sortState={sortState} onSortChange={setSortState} aria-label="Company table">
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell sortKey="name" sortable>
            Company
          </Table.HeaderCell>
          <Table.HeaderCell sortKey="industry" sortable>
            Industry
          </Table.HeaderCell>
          <Table.HeaderCell sortKey="employees" sortable align="right">
            Employees
          </Table.HeaderCell>
          <Table.HeaderCell sortKey="score" sortable align="right">
            Score
          </Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name} interactive onClick={handleRowClick}>
            <Table.Cell>{row.name}</Table.Cell>
            <Table.Cell>{row.industry}</Table.Cell>
            <Table.Cell align="right">{row.employees.toLocaleString()}</Table.Cell>
            <Table.Cell align="right">
              <Badge tone="primary">{row.score}</Badge>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}

export const Sortable: Story = {
  render: () => <SortableTableStory />,
  play: async ({ canvasElement }) => {
    const headers = canvasElement.querySelectorAll('th button')

    if (headers[0]) {
      await userEvent.click(headers[0])
    }

    if (headers[1]) {
      await userEvent.click(headers[1])
    }

    const row = canvasElement.querySelector('tbody tr[role="button"]')
    if (row) {
      await userEvent.click(row)
    }
  },
}

export const Loading: Story = {
  render: () => <Table columns={2} loading aria-label="Loading table" />, 
}

export const Empty: Story = {
  render: () => (
    <Table
      columns={4}
      aria-label="Empty company table"
      emptyState={
        <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'center', padding: '1rem 0' }}>
          <strong>No rows available</strong>
          <span>Use filters or data loading to populate the table.</span>
        </div>
      }
    >
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Company</Table.HeaderCell>
          <Table.HeaderCell>Industry</Table.HeaderCell>
          <Table.HeaderCell align="right">Employees</Table.HeaderCell>
          <Table.HeaderCell align="right">Score</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body />
    </Table>
  ),
}
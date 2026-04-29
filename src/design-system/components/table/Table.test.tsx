import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Table } from './Table'

describe('Table', () => {
  it('announces loading and emits sort updates', async () => {
    const user = userEvent.setup()
    const handleSortChange = jest.fn()

    render(
      <Table columns={2} sortState={{ key: 'name', direction: 'asc' }} onSortChange={handleSortChange}>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell sortKey="name" sortable>
              Name
            </Table.HeaderCell>
            <Table.HeaderCell>Industry</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body loading loadingLabel="Loading accounts" />
      </Table>,
    )

    expect(screen.getByRole('status', { name: 'Loading accounts' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /name/i }))
    expect(handleSortChange).toHaveBeenCalledWith({ key: 'name', direction: 'desc' })
  })
})
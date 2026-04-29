import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('associates label, helper text, and error state', async () => {
    const user = userEvent.setup()

    render(
      <Input
        label="Company"
        helperText="Use the legal entity name"
        error="Required"
        placeholder="Enter company"
      />,
    )

    const input = screen.getByPlaceholderText('Enter company')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Use the legal entity name')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Required')

    await user.type(input, 'Acme')
    expect(input).toHaveValue('Acme')
  })
})
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from './Select'

const options = [
  { value: 'biotech', label: 'Biotech' },
  { value: 'fintech', label: 'Fintech' },
  { value: 'security', label: 'Security' },
]

describe('Select', () => {
  it('filters options and selects the highlighted result', async () => {
    const user = userEvent.setup()
    const handleChange = jest.fn()

    render(<Select label="Industry" options={options} onValueChange={handleChange} />)

    await user.click(screen.getByRole('combobox'))
    await user.type(screen.getByRole('searchbox'), 'fin')
    await user.keyboard('{ArrowDown}{Enter}')

    expect(handleChange).toHaveBeenCalledWith('fintech')
    expect(screen.getByRole('combobox')).toHaveTextContent('Fintech')
  })
})
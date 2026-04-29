import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('blocks interaction while loading', async () => {
    const user = userEvent.setup()
    const handleClick = jest.fn()

    render(
      <Button loading onClick={handleClick}>
        Save changes
      </Button>,
    )

    const button = screen.getByRole('button', { name: /save changes/i })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    await user.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })
})
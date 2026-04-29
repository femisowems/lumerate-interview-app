import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('invokes the click handler', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()

    render(<Button onClick={handleClick}>Save changes</Button>)

    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(handleClick).toHaveBeenCalledOnce()
  })
})

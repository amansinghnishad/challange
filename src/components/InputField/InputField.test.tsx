import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InputField from './index'

describe('InputField', () => {
  it('renders label and helper text', () => {
    render(<InputField label="Name" helperText="Help" placeholder="Type" />)
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByText('Help')).toBeInTheDocument()
  })

  it('supports clear button', async () => {
    const user = userEvent.setup()
    const handle = vi.fn()
    render(<InputField value="abc" onChange={handle} clearable aria-label="Name" />)
    await user.click(screen.getByRole('button', { name: /clear input/i }))
    expect(handle).toHaveBeenCalled()
  })
})

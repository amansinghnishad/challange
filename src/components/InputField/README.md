# InputField

Flexible, accessible input with variants, sizes, validation, loading, optional clear button and password toggle. Supports light/dark via CSS variables.

## Props

- value, onChange
- label, placeholder, helperText, errorMessage
- disabled, invalid, loading
- variant: 'filled' | 'outlined' | 'ghost'
- size: 'sm' | 'md' | 'lg'
- clearable?: boolean
- type?: 'text' | 'password' | 'email' | 'number' | 'search'
- passwordToggle?: boolean

## Usage

```tsx
import InputField from './components/InputField'

export function Demo() {
  return (
    <InputField
      label="Email"
      placeholder="you@example.com"
      variant="outlined"
      size="md"
      helperText="We'll never share your email."
    />
  )
}
```

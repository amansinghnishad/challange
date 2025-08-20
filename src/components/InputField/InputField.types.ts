export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
	value?: string
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
	label?: string
	placeholder?: string
	helperText?: string
	errorMessage?: string
	disabled?: boolean
	invalid?: boolean
	loading?: boolean
	variant?: InputVariant
	size?: InputSize
	clearable?: boolean
	type?: 'text' | 'password' | 'email' | 'number' | 'search'
	passwordToggle?: boolean
	id?: string
}

export interface InputTokens {
	radius: string
	colors: {
		text: string
		bg: string
		border: string
		focus: string
		muted: string
		danger: string
	}
	heights: Record<InputSize, string>
	paddings: Record<InputSize, string>
}

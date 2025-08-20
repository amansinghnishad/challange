import React, { useId, useMemo, useState } from 'react'
import cls from './InputField.module.css'
import type { InputFieldProps } from './InputField.types'
import { cx } from '../../utils/cx'

const sizeClass: Record<NonNullable<InputFieldProps['size']>, string> = {
	sm: cls.sizeSm,
	md: cls.sizeMd,
	lg: cls.sizeLg,
}

const variantClass: Record<NonNullable<InputFieldProps['variant']>, string> = {
	filled: cls.variantFilled,
	outlined: cls.variantOutlined,
	ghost: cls.variantGhost,
}

export const InputField: React.FC<InputFieldProps> = ({
	value,
	onChange,
	label,
	placeholder,
	helperText,
	errorMessage,
	disabled = false,
	invalid = false,
	loading = false,
	variant = 'outlined',
	size = 'md',
	clearable = false,
	type = 'text',
	passwordToggle = false,
	id,
	className,
	...rest
}) => {
	const inputId = useId()
	const [showPassword, setShowPassword] = useState(false)

	const isPassword = type === 'password'
	const actualType = isPassword && passwordToggle ? (showPassword ? 'text' : 'password') : type

	const showClear = clearable && !disabled && !!value && !loading

		const wrapperClass = useMemo(
			() =>
				cx(
					cls.wrapper,
					variantClass[variant],
					sizeClass[size],
					disabled && cls.disabled,
					invalid && cls.invalid,
					loading && cls.loading,
					className,
				),
			[variant, size, disabled, invalid, loading, className],
		)

	return (
		<div className={cls.container} data-invalid={invalid || undefined}>
			{label && (
				<label className={cls.label} htmlFor={id || inputId}>
					{label}
				</label>
			)}
			<div className={wrapperClass}>
						<input
					id={id || inputId}
					className={cls.input}
					type={actualType}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					disabled={disabled}
					aria-invalid={invalid || undefined}
					aria-busy={loading || undefined}
							aria-describedby={
								errorMessage
									? (id || inputId) + '-error'
									: helperText
										? (id || inputId) + '-helper'
										: undefined
							}
					{...rest}
				/>

				{loading && (
					<span className={cls.spinner} role="progressbar" aria-label="Loading" />
				)}

				{isPassword && passwordToggle && (
					<button
						type="button"
						className={cls.iconBtn}
						onClick={() => setShowPassword((s) => !s)}
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						disabled={disabled}
						tabIndex={-1}
					>
						{showPassword ? '🙈' : '👁️'}
					</button>
				)}

				{showClear && (
					<button
						type="button"
						className={cls.iconBtn}
						onClick={() => onChange?.({
							target: { value: '' },
						} as unknown as React.ChangeEvent<HTMLInputElement>)}
						aria-label="Clear input"
						tabIndex={-1}
					>
						✕
					</button>
				)}
			</div>
			{errorMessage ? (
				<div role="alert" className={cls.error} id={(id || inputId) + '-error'}>
					{errorMessage}
				</div>
			) : helperText ? (
				<div className={cls.helper} id={(id || inputId) + '-helper'}>
					{helperText}
				</div>
			) : null}
		</div>
	)
}

export default InputField

import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
	EMAIL_RULE,
	EMAIL_RULE_MESSAGE,
	FIELD_REQUIRED_MESSAGE,
	// PASSWORD_RULE,
	// PASSWORD_RULE_MESSAGE
} from '~/utils/validators'

type LoginFormData = {
	email: string
	password: string
	rememberMe: boolean
}

type LoginFormProps = {
	onSubmit?: (data: LoginFormData) => Promise<void> | void
	onSwitchToRegister?: () => void
	isSubmitting?: boolean
}

type LoginFormErrors = {
	email?: string
	password?: string
}

const LoginForm = ({ onSubmit, onSwitchToRegister, isSubmitting = false }: LoginFormProps) => {
	const [searchParams] = useSearchParams()
	const [formData, setFormData] = useState<LoginFormData>({
		email: '',
		password: '',
		rememberMe: true
	})
	const [errors, setErrors] = useState<LoginFormErrors>({})

	const registeredEmail = searchParams.get('registeredEmail')
	const verifiedEmail = searchParams.get('verifiedEmail')

	const validate = () => {
		const nextErrors: LoginFormErrors = {}

		if (!formData.email.trim()) {
			nextErrors.email = FIELD_REQUIRED_MESSAGE
		} else if (!EMAIL_RULE.test(formData.email)) {
			nextErrors.email = EMAIL_RULE_MESSAGE
		}

		// if (!formData.password) {
		// 	nextErrors.password = FIELD_REQUIRED_MESSAGE
		// } else if (!PASSWORD_RULE.test(formData.password)) {
		// 	nextErrors.password = PASSWORD_RULE_MESSAGE
		// }

		setErrors(nextErrors)
		return Object.keys(nextErrors).length === 0
	}

	const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (!validate()) return

		await onSubmit?.(formData)
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			{registeredEmail && (
				<div className='rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700'>
					Please check your email to verify your account.
				</div>
			)}

			{verifiedEmail && (
				<div className='rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700'>
					Your account has been verified. You can now sign in.
				</div>
			)}

			<div>
				<label htmlFor='login-email' className='mb-2 block text-sm font-medium text-gray-700'>
					Email
				</label>
				<input
					id='login-email'
					type='email'
					value={formData.email}
					onChange={(event) => {
						setFormData((prev) => ({ ...prev, email: event.target.value }))
						if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
					}}
					placeholder='email@example.com'
					className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-gray-400'
				/>
				{errors.email && <p className='mt-1 text-xs text-red-500'>{errors.email}</p>}
			</div>

			<div>
				<label htmlFor='login-password' className='mb-2 block text-sm font-medium text-gray-700'>
					Password
				</label>
				<input
					id='login-password'
					type='password'
					value={formData.password}
					onChange={(event) => {
						setFormData((prev) => ({ ...prev, password: event.target.value }))
						if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
					}}
					placeholder='Enter your password'
					className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-gray-400'
				/>
				{errors.password && <p className='mt-1 text-xs text-red-500'>{errors.password}</p>}
			</div>

			<div className='flex items-center justify-between'>
				<label className='inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700'>
					<input
						type='checkbox'
						checked={formData.rememberMe}
						onChange={(event) => {
							setFormData((prev) => ({ ...prev, rememberMe: event.target.checked }))
						}}
						className='h-4 w-4 rounded border-gray-300'
					/>
					Remember me
				</label>

				<button
					type='button'
					onClick={onSwitchToRegister}
					className='text-sm font-medium text-gray-800 underline underline-offset-2'
				>
					Create account
				</button>
			</div>

			<button
				type='submit'
				disabled={isSubmitting}
				className='w-full rounded-xl bg-black px-4 py-3 text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60'
			>
				{isSubmitting ? 'Signing in...' : 'Sign in'}
			</button>
		</form>
	)
}

export default LoginForm

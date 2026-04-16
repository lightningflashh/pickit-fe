import { useState, type SubmitEvent } from 'react'
import {
	EMAIL_RULE,
	EMAIL_RULE_MESSAGE,
	FIELD_REQUIRED_MESSAGE,
	PASSWORD_CONFIRMATION_MESSAGE,
	PASSWORD_RULE,
	PASSWORD_RULE_MESSAGE
} from '~/utils/validators'

type RegisterFormData = {
	full_name: string
	email: string
	password: string
	confirmPassword: string
	acceptTerms: boolean
}

type RegisterFormProps = {
	onSubmit?: (data: RegisterFormData) => Promise<void> | void
	onSwitchToLogin?: () => void
	isSubmitting?: boolean
}

type RegisterFormErrors = {
	full_name?: string
	email?: string
	password?: string
	confirmPassword?: string
	acceptTerms?: string
}

const RegisterForm = ({ onSubmit, onSwitchToLogin, isSubmitting = false }: RegisterFormProps) => {
	const [formData, setFormData] = useState<RegisterFormData>({
		full_name: '',
		email: '',
		password: '',
		confirmPassword: '',
		acceptTerms: false
	})
	const [errors, setErrors] = useState<RegisterFormErrors>({})

	const validate = () => {
		const nextErrors: RegisterFormErrors = {}

		if (!formData.full_name.trim()) {
			nextErrors.full_name = FIELD_REQUIRED_MESSAGE
		}

		if (!formData.email.trim()) {
			nextErrors.email = FIELD_REQUIRED_MESSAGE
		} else if (!EMAIL_RULE.test(formData.email)) {
			nextErrors.email = EMAIL_RULE_MESSAGE
		}

		if (!formData.password) {
			nextErrors.password = FIELD_REQUIRED_MESSAGE
		} else if (!PASSWORD_RULE.test(formData.password)) {
			nextErrors.password = PASSWORD_RULE_MESSAGE
		}

		if (!formData.confirmPassword) {
			nextErrors.confirmPassword = FIELD_REQUIRED_MESSAGE
		} else if (formData.confirmPassword !== formData.password) {
			nextErrors.confirmPassword = PASSWORD_CONFIRMATION_MESSAGE
		}

		if (!formData.acceptTerms) {
			nextErrors.acceptTerms = 'Please accept the terms and policy to continue.'
		}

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
			<div>
				<label htmlFor='register-name' className='mb-2 block text-sm font-medium text-gray-700'>
					Full name
				</label>
				<input
					id='register-name'
					type='text'
					value={formData.full_name}
					onChange={(event) => {
						setFormData((prev) => ({ ...prev, full_name: event.target.value }))
						if (errors.full_name) setErrors((prev) => ({ ...prev, full_name: undefined }))
					}}
					placeholder='Your full name'
					className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-gray-400'
				/>
				{errors.full_name && <p className='mt-1 text-xs text-red-500'>{errors.full_name}</p>}
			</div>

			<div>
				<label htmlFor='register-email' className='mb-2 block text-sm font-medium text-gray-700'>
					Email
				</label>
				<input
					id='register-email'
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
				<label htmlFor='register-password' className='mb-2 block text-sm font-medium text-gray-700'>
					Password
				</label>
				<input
					id='register-password'
					type='password'
					value={formData.password}
					onChange={(event) => {
						setFormData((prev) => ({ ...prev, password: event.target.value }))
						if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
					}}
					placeholder='At least 8 chars, 1 letter, 1 number'
					className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-gray-400'
				/>
				{errors.password && <p className='mt-1 text-xs text-red-500'>{errors.password}</p>}
			</div>

			<div>
				<label htmlFor='register-confirm-password' className='mb-2 block text-sm font-medium text-gray-700'>
					Confirm password
				</label>
				<input
					id='register-confirm-password'
					type='password'
					value={formData.confirmPassword}
					onChange={(event) => {
						setFormData((prev) => ({ ...prev, confirmPassword: event.target.value }))
						if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
					}}
					placeholder='Retype your password'
					className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-gray-400'
				/>
				{errors.confirmPassword && <p className='mt-1 text-xs text-red-500'>{errors.confirmPassword}</p>}
			</div>

			<div>
				<label className='inline-flex cursor-pointer items-start gap-2 text-sm text-gray-700'>
					<input
						type='checkbox'
						checked={formData.acceptTerms}
						onChange={(event) => {
							setFormData((prev) => ({ ...prev, acceptTerms: event.target.checked }))
							if (errors.acceptTerms) setErrors((prev) => ({ ...prev, acceptTerms: undefined }))
						}}
						className='mt-0.5 h-4 w-4 rounded border-gray-300'
					/>
					<span>I agree with terms and privacy policy.</span>
				</label>
				{errors.acceptTerms && <p className='mt-1 text-xs text-red-500'>{errors.acceptTerms}</p>}
			</div>

			<button
				type='submit'
				disabled={isSubmitting}
				className='w-full rounded-xl bg-black px-4 py-3 text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60'
			>
				{isSubmitting ? 'Creating account...' : 'Create account'}
			</button>

			<button
				type='button'
				onClick={onSwitchToLogin}
				className='w-full text-sm font-medium text-gray-800 underline underline-offset-2'
			>
				Already have an account? Sign in
			</button>
		</form>
	)
}

export default RegisterForm

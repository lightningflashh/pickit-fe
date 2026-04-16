import { toast } from 'react-toastify'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import LoginForm from '~/pages/Auth/LoginForm'
import RegisterForm from '~/pages/Auth/RegisterForm'

import { loginUserAPI } from '~/redux/user/userSlice'
import type { AppDispatch } from '~/redux/store'
import { registerUserAPI } from '~/apis'
import type { RegistrationUser } from '~/types'

type LoginPayload = {
  email: string
  password: string
  rememberMe: boolean
}

const Auth = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const location = useLocation()

  const mode = location.pathname === '/register' ? 'register' : 'login'


  const handleLoginSubmit = async (data: LoginPayload) => {
    try {
      await toast.promise(
        dispatch(
          loginUserAPI({
            email: data.email,
            password: data.password
          })
        ).unwrap(),
        {
          pending: 'Logging in...'
        }
      )

      toast.success('Login successful!')
      navigate('/')
    } catch {
      toast.error('Login failed')
    }
  }

  const handleRegisterSubmit = async (data: RegistrationUser) => {
    try {
      await toast.promise(
        registerUserAPI({
          email: data.email,
          password: data.password,
          full_name: data.full_name
        }),
        {
          pending: 'Creating your account...',
          success: 'Account created successfully!',
          error: 'Error creating account. Please try again.'
        }
      ).then((user) => {
        navigate(`/login?registeredEmail=${user.email}`)
      })
    } catch {
      toast.error('Register failed')
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-white via-gray-50 to-gray-100 px-4 py-8">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

        {/* HEADER */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Pick!T account
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>

          <p className="mt-1 text-sm text-gray-600">
            {mode === 'login'
              ? 'Sign in to continue your shopping journey.'
              : 'Register now and start discovering products you love.'}
          </p>
        </div>

        {/* SWITCH TAB */}
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              mode === 'login'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => navigate('/register')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              mode === 'register'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Register
          </button>
        </div>

        {/* FORM */}
        {mode === 'login' ? (
          <LoginForm
            onSubmit={handleLoginSubmit}
            onSwitchToRegister={() => navigate('/register')}
            isSubmitting={false}
          />
        ) : (
          <RegisterForm
            onSubmit={handleRegisterSubmit}
            onSwitchToLogin={() => navigate('/login')}
            isSubmitting={false}
          />
        )}
      </div>
    </main>
  )
}

export default Auth
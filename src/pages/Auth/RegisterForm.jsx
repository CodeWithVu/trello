// TrungQuanDev: https://youtube.com/@trungquandev
import { Link, useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash, FaLock } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { useState } from 'react'
import TrelloIcon from '~/assets/trello.svg?react'
import { useForm } from 'react-hook-form'
import { EMAIL_RULE, PASSWORD_RULE, FIELD_REQUIRED_MESSAGE, PASSWORD_RULE_MESSAGE, EMAIL_RULE_MESSAGE, PASSWORD_CONFIRMATION_MESSAGE } from '~/utils/validators'
import FieldErrorAlert from '~/components/Form/FieldErrorAlert'
import { registerUserAPI } from '~/apis'
import { toast } from 'react-toastify'
import PolarBearCompanion from './PolarBearCompanion'

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isPasswordFocused, setIsPasswordFocused] = useState(false)
  const { register, handleSubmit, formState: { errors }, watch } = useForm()
  const navigate = useNavigate()

  const submitRegister = (data) => {
    const { email, password } = data
    toast.promise(
      registerUserAPI({ email, password }),
      { pending: 'Đang đăng ký tài khoản.... ' }
    ).then(user => {
      navigate(`/login?registeredEmail=${user.email}`)
    })
  }


  return (
    <div className="panda-login">
      <PolarBearCompanion isCoveringEyes={isPasswordFocused} />
      <form
        className="panda-login__form auth-form-enter"
        style={{ animationDelay: '200ms' }}
        onSubmit={handleSubmit(submitRegister)}
        onFocus={(event) => {
          setIsPasswordFocused(Boolean(event.target.closest('[data-password-field]')))
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPasswordFocused(false)
        }}
      >
        <div className="flow-root w-full bg-white rounded-lg shadow-lg pt-4">
          {/* Avatars */}
          <div className="m-4 flex justify-center gap-1">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full">
              <FaLock className="text-white" />
            </div>
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full">
              <TrelloIcon className="text-white" />
            </div>
          </div>


          {/* Form Fields */}
          <div className="px-4 pb-4">
            <div className="mt-4">
              <input
                autoFocus
                type="text"
                placeholder="Enter Email..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                {...register('email', {
                  required: FIELD_REQUIRED_MESSAGE,
                  pattern: {
                    value: EMAIL_RULE,
                    message: EMAIL_RULE_MESSAGE
                  }
                })}
              />
              <FieldErrorAlert errors={errors} fieldName={'email'} />
            </div>
            <div className="mt-4">
              <div className="relative" data-password-field>
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Enter Password..."
                  className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                  {...register('password', {
                    required: FIELD_REQUIRED_MESSAGE,
                    pattern: {
                      value: PASSWORD_RULE,
                      message: PASSWORD_RULE_MESSAGE
                    }
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-gray-500 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-controls="register-password"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
              </div>
              <FieldErrorAlert errors={errors} fieldName={'password'} />
            </div>
            <div className="mt-4">
              <div className="relative" data-password-field>
                <input
                  id="register-password-confirmation"
                  type={showConfirmation ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Enter Password Confirmation..."
                  className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                  {...register('password_confirmation', {
                    validate: (value) => {
                      // eslint-disable-next-line react-hooks/incompatible-library
                      if (value === watch('password')) return true
                      return PASSWORD_CONFIRMATION_MESSAGE
                    }
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-gray-500 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
                  aria-label={showConfirmation ? 'Hide password confirmation' : 'Show password confirmation'}
                  aria-controls="register-password-confirmation"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => setShowConfirmation((visible) => !visible)}
                >
                  {showConfirmation ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
              </div>
              <FieldErrorAlert errors={errors} fieldName={'password_confirmation'} />
            </div>
          </div>

          {/* Submit Button */}
          <div className="px-4 pb-4">
            <button
              type="submit"
              className="interceptor-loading w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-200"
            >
            Register
            </button>
          </div>

          <div className="px-4 pb-4">
            <div className="mb-4 flex items-center gap-3 text-xs text-gray-500">
              <span className="h-px flex-1 bg-gray-200" />
              <span>or</span>
              <span className="h-px flex-1 bg-gray-200" />
            </div>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              onClick={() => toast.info('Google sign-in is not available yet. Please register with your email and password.', {
                toastId: 'google-login-unavailable'
              })}
            >
              <FcGoogle className="h-5 w-5 shrink-0" aria-hidden="true" />
              Login with Google
            </button>
          </div>

          {/* Login Link */}
          <div className="px-4 pb-4 text-center">
            <p className="text-gray-700">Already have an account?</p>
            <Link to="/login" className="no-underline">
              <p className="text-blue-600 hover:text-yellow-400 font-semibold">Log in!</p>
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}

export default RegisterForm

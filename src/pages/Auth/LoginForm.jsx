// TrungQuanDev: https://youtube.com/@trungquandev
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { FaEye, FaEyeSlash, FaLock } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import TrelloIcon from '~/assets/trello.svg?react'
import { useForm } from 'react-hook-form'
import { EMAIL_RULE, PASSWORD_RULE, FIELD_REQUIRED_MESSAGE, PASSWORD_RULE_MESSAGE, EMAIL_RULE_MESSAGE } from '~/utils/validators'
import FieldErrorAlert from '~/components/Form/FieldErrorAlert'
import { loginUserAPI } from '~/redux/user/userSlice'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import PandaCompanion from './PandaCompanion'
import { useState } from 'react'

function LoginForm() {
  const [isPasswordFocused, setIsPasswordFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm()
  let [searchParams] = useSearchParams()
  const registeredEmail = searchParams.get('registeredEmail')
  const verifiedEmail = searchParams.get('verifiedEmail')

  const submitLogin = (data) => {
    const { email, password } = data
    toast.promise(
      dispatch(loginUserAPI({ email, password })),
      { pending: 'Logging in...' }
    ).then(res => {
      if (!res.error) navigate('/')
    })
  }


  return (
    <div className="panda-login">
      <PandaCompanion isCoveringEyes={isPasswordFocused} />
      <form className="panda-login__form auth-form-enter" style={{ animationDelay: '200ms' }} onSubmit={handleSubmit(submitLogin)}>
        <div className="flow-root w-full bg-white rounded-lg shadow-lg">
          {/* Avatars */}
          <div className="m-4 flex justify-center gap-1 pt-4">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full">
              <FaLock className="text-white" />
            </div>
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full">
              <TrelloIcon className="text-white" />
            </div>
          </div>


          {/* Alerts */}
          <div className="mt-4 flex justify-center flex-col px-4">
            { verifiedEmail &&
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              Your email&nbsp;
            <span className="font-bold hover:text-yellow-400">{verifiedEmail}</span>
              &nbsp;has been verified.<br />Now you can login to enjoy our services! Have a good day!
          </div>
            }
            {registeredEmail &&
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
              An email has been sent to&nbsp;
              <span className="font-bold hover:text-yellow-400">{registeredEmail}</span>
              <br />Please check and verify your account before logging in!
            </div>
            }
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
              <div
                className="relative"
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setIsPasswordFocused(false)
                }}
              >
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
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
                  aria-controls="login-password"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
              </div>
              <FieldErrorAlert errors={errors} fieldName={'password'} />
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                className="rounded text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
                onClick={() => toast.info('Please contact your administrator for help resetting your password.', {
                  toastId: 'forgot-password-help'
                })}
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="px-4 pb-4">
            <button
              type="submit"
              className="interceptor-loading w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-200"
            >
              Login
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
              onClick={() => toast.info('Google sign-in is not available yet. Please sign in with your email and password.', {
                toastId: 'google-login-unavailable'
              })}
            >
              <FcGoogle className="h-5 w-5 shrink-0" aria-hidden="true" />
              Login with Google
            </button>
          </div>

          {/* Register Link */}
          <div className="px-4 pb-4 text-center">
            <Link to="/register" className="no-underline">
              <p className="text-blue-600 hover:text-yellow-400 font-semibold">Create account!</p>
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}

export default LoginForm

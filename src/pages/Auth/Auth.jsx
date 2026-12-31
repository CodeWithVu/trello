// TrungQuanDev: https://youtube.com/@trungquandev
import { useLocation, Navigate } from 'react-router-dom'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import BambooBackground from '~/components/Background/BambooBackground'
import ArcticBackground from './ArcticBackground'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '~/redux/user/userSlice'

function Auth() {
  const location = useLocation()
  // console.log(location)
  const isLogin = location.pathname === '/login'
  const isRegister = location.pathname === '/register'

  const currentUser = useSelector(selectCurrentUser)

  if (currentUser) {
    return <Navigate to="/" replace={true} />
  }

  return (
    <div
      className={`flex flex-col min-h-screen items-center justify-start${isLogin ? ' bamboo-login' : ''}${isRegister ? ' arctic-register' : ''}`}
    >
      {isLogin && <BambooBackground />}
      {isRegister && <ArcticBackground />}
      {isLogin && <LoginForm />}
      {isRegister && <RegisterForm />}
    </div>
  )
}

export default Auth

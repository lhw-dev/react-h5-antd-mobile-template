import { Navigate, useLocation } from 'react-router-dom'
import { useUserStore } from '@/stores'
import { NavBar } from 'antd-mobile'
import { useEffect } from 'react'

interface AuthGuardProps {
  children: React.ReactNode
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isLogin } = useUserStore()
  const location = useLocation()

  useEffect(() => {
    // 动态设置页面标题
    const meta =
      (location.state as { meta?: { title?: string } })?.meta ||
      (location.pathname === '/home'
        ? { title: '首页' }
        : location.pathname === '/profile'
          ? { title: '我的' }
          : { title: '' })
    if (meta?.title) {
      document.title = meta.title + ' | react18-h5-template'
    }
  }, [location])

  if (!isLogin) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}

export default AuthGuard

import { lazy } from 'react'
import { Navigate, RouteObject } from 'react-router-dom'
import type { RouteMeta } from '@/types'
import AuthGuard from '@/components/Auth'

// 懒加载页面
const Home = lazy(() => import('@/pages/Home'))
const Login = lazy(() => import('@/pages/Login'))
const Profile = lazy(() => import('@/pages/Profile'))
const NotFound = lazy(() => import('@/pages/NotFound'))

// 路由配置
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/home" replace />,
  },
  {
    path: '/login',
    element: <Login />,
    handle: { meta: { title: '登录', requiresAuth: false } as RouteMeta },
  },
  {
    path: '/home',
    element: (
      <AuthGuard>
        <Home />
      </AuthGuard>
    ),
    handle: {
      meta: { title: '首页', requiresAuth: true, tabBar: true, icon: 'HomeOutline' } as RouteMeta,
    },
  },
  {
    path: '/profile',
    element: (
      <AuthGuard>
        <Profile />
      </AuthGuard>
    ),
    handle: {
      meta: {
        title: '我的',
        requiresAuth: true,
        tabBar: true,
        icon: 'UserCircleOutline',
      } as RouteMeta,
    },
  },
  {
    path: '*',
    element: <NotFound />,
    handle: { meta: { title: '页面不存在', requiresAuth: false } as RouteMeta },
  },
]

// TabBar 路由列表
export const tabBarRoutes = routes.filter(
  route => (route.handle as { meta: RouteMeta })?.meta?.tabBar
)

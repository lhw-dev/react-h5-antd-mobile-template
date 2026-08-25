import { useLocation, useNavigate } from 'react-router-dom'
import { TabBar } from 'antd-mobile'
import { HeartOutline, UserCircleOutline } from 'antd-mobile-icons'
import { useGlobalStore } from '@/stores'
import type { RouteMeta } from '@/types'

const tabItems = [
  { key: '/home', title: '首页', icon: <HeartOutline /> },
  { key: '/profile', title: '我的', icon: <UserCircleOutline /> },
]

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { showTabBar } = useGlobalStore()

  // 判断当前路由是否需要显示 TabBar
  const currentRoute = location.pathname
  const shouldShowTabBar = tabItems.some(item => item.key === currentRoute) && showTabBar

  return (
    <div className="layout-container">
      <main className="layout-main">{children}</main>

      {shouldShowTabBar && (
        <TabBar activeKey={currentRoute} onChange={key => navigate(key)} className="layout-tabbar">
          {tabItems.map(item => (
            <TabBar.Item key={item.key} icon={item.icon} title={item.title} />
          ))}
        </TabBar>
      )}
    </div>
  )
}

export default Layout

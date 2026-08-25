import { useNavigate } from 'react-router-dom'
import { List, Button, Avatar, Badge, Toast } from 'antd-mobile'
import {
  SetOutline,
  MessageOutline,
  ContentOutline,
  StarOutline,
  CouponOutline,
} from 'antd-mobile-icons'
import { Layout } from '@/components'
import { useUserStore, useGlobalStore } from '@/stores'
import './index.scss'

const menuItems = [
  { icon: <ContentOutline />, title: '我的订单', badge: 2 },
  { icon: <CouponOutline />, title: '优惠券', badge: 0 },
  { icon: <StarOutline />, title: '我的收藏', badge: 0 },
  { icon: <MessageOutline />, title: '消息中心', badge: 5 },
  { icon: <SetOutline />, title: '设置', badge: 0 },
]

const Profile: React.FC = () => {
  const navigate = useNavigate()
  const { userInfo, logout } = useUserStore()
  const { setShowTabBar } = useGlobalStore()

  const handleLogout = () => {
    logout()
    Toast.show({ icon: 'success', content: '已退出登录' })
    navigate('/login', { replace: true })
  }

  return (
    <Layout>
      <div className="profile-page">
        {/* 用户信息卡片 */}
        <div className="profile-header">
          <div className="user-info">
            <Avatar
              src={userInfo?.avatar || ''}
              fallback={<div className="avatar-fallback">{userInfo?.nickname?.[0] || 'U'}</div>}
              style={{ '--size': '64px' } as React.CSSProperties}
            />
            <div className="user-detail">
              <h3 className="nickname">{userInfo?.nickname || userInfo?.username || '未登录'}</h3>
              <p className="user-id">ID: {userInfo?.id || '--'}</p>
            </div>
          </div>
        </div>

        {/* 数据统计 */}
        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-value">12</div>
            <div className="stat-label">收藏</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">5</div>
            <div className="stat-label">足迹</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">3</div>
            <div className="stat-label">优惠券</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">0</div>
            <div className="stat-label">积分</div>
          </div>
        </div>

        {/* 菜单列表 */}
        <List className="profile-menu">
          {menuItems.map((item, index) => (
            <List.Item
              key={index}
              prefix={item.icon}
              extra={
                item.badge > 0 ? (
                  <Badge
                    content={item.badge}
                    style={{ '--right': '-4px' } as React.CSSProperties}
                  ></Badge>
                ) : (
                  ''
                )
              }
              onClick={() => Toast.show(`${item.title} 功能开发中`)}
            >
              {item.title}
            </List.Item>
          ))}
        </List>

        {/* 退出登录 */}
        <div className="logout-section">
          <Button block color="danger" onClick={handleLogout}>
            退出登录
          </Button>
        </div>

        {/* 版本信息 */}
        <div className="version-info">
          <p>React H5 v1.0.0</p>
          <p>React 18 + TypeScript + Vite + antd-mobile v5</p>
        </div>
      </div>
    </Layout>
  )
}

export default Profile

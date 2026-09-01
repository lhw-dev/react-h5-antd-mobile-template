import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Form, Input, Button, Toast } from 'antd-mobile'
import { EyeInvisibleOutline, EyeOutline } from 'antd-mobile-icons'
import { useUserStore } from '@/stores'
// import { userApi } from '@/services/api'
import './index.scss'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { setToken, setUserInfo } = useUserStore()
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true)
    try {
      // 模拟登录（实际对接后端时替换为真实 API）
      // const res = await userApi.login(values)

      // 模拟数据
      await new Promise(resolve => setTimeout(resolve, 1000))
      const mockToken = 'mock_token_' + Date.now()
      const mockUserInfo = {
        id: '1',
        username: values.username,
        nickname: '测试用户',
        avatar: '',
        roles: ['user'],
        permissions: ['read', 'write'],
      }

      setToken(mockToken)
      setUserInfo(mockUserInfo)

      Toast.show({ icon: 'success', content: '登录成功' })

      const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/home'
      navigate(from, { replace: true })
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-header">
        <h1>欢迎登录</h1>
        <p>React H5 移动端应用</p>
      </div>

      <Form
        layout="vertical"
        onFinish={onFinish}
        footer={
          <Button block type="submit" color="primary" size="large" loading={loading}>
            登录
          </Button>
        }
      >
        <Form.Item
          name="username"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="请输入用户名" clearable />
        </Form.Item>

        <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
          <div className="password-input-wrapper">
            <Input placeholder="请输入密码" type={visible ? 'text' : 'password'} clearable />
            <div className="eye-icon" onClick={() => setVisible(!visible)}>
              {visible ? <EyeOutline /> : <EyeInvisibleOutline />}
            </div>
          </div>
        </Form.Item>
      </Form>

      <div className="login-tips">
        <p>测试账号：任意用户名 / 任意密码</p>
      </div>
    </div>
  )
}

export default Login

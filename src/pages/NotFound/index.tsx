import { useNavigate } from 'react-router-dom'
import { Result, Button } from 'antd-mobile'
import { useGlobalStore } from '@/stores'
import { useEffect } from 'react'

const NotFound: React.FC = () => {
  const navigate = useNavigate()
  const { setShowTabBar } = useGlobalStore()

  useEffect(() => {
    setShowTabBar(false)
  }, [setShowTabBar])

  return (
    <div className="notfound-page">
      <Result status="error" title="404" description="抱歉，您访问的页面不存在" />
      <div className="notfound-actions">
        <Button color="primary" onClick={() => navigate('/home')}>
          返回首页
        </Button>
      </div>
    </div>
  )
}

export default NotFound

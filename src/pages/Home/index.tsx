import { useEffect } from 'react'
import { PullToRefresh, Swiper, NoticeBar, Grid, Card, Tag, Toast } from 'antd-mobile'
import { Layout } from '@/components'
import { useGlobalStore } from '@/stores'
import './index.scss'

const bannerList = [
  { id: 1, color: '#1677ff', title: 'React H5 架构' },
  { id: 2, color: '#00b578', title: 'antd-mobile v5' },
  { id: 3, color: '#ff8f1f', title: 'Zustand 状态管理' },
]

const gridItems = [
  { icon: '🔥', title: '热门', color: '#ff4d4f' },
  { icon: '📱', title: '手机', color: '#1677ff' },
  { icon: '💻', title: '电脑', color: '#00b578' },
  { icon: '🏠', title: '家居', color: '#ff8f1f' },
  { icon: '👕', title: '服饰', color: '#722ed1' },
  { icon: '🍔', title: '美食', color: '#eb2f96' },
  { icon: '🎮', title: '游戏', color: '#13c2c2' },
  { icon: '⚡', title: '充值', color: '#fa8c16' },
]

const Home: React.FC = () => {
  const { setShowTabBar } = useGlobalStore()

  useEffect(() => {
    setShowTabBar(true)
  }, [setShowTabBar])

  const onRefresh = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    Toast.show({ icon: 'success', content: '刷新成功' })
  }

  return (
    <Layout>
      <PullToRefresh onRefresh={onRefresh}>
        <div className="home-page">
          {/* 搜索栏 */}
          <div className="home-search">
            <div className="search-input" onClick={() => Toast.show('搜索功能开发中')}>
              🔍 搜索商品/内容
            </div>
          </div>

          {/* 轮播图 */}
          <Swiper className="home-banner" autoplay loop>
            {bannerList.map(item => (
              <Swiper.Item key={item.id}>
                <div className="banner-item" style={{ backgroundColor: item.color }}>
                  <h3>{item.title}</h3>
                </div>
              </Swiper.Item>
            ))}
          </Swiper>

          {/* 公告 */}
          <NoticeBar
            content="🎉 欢迎使用 React H5 开源架构！基于 React18 + TypeScript + Vite + antd-mobile v5 + Zustand 构建"
            color="alert"
          />

          {/* 功能网格 */}
          <Grid columns={4} gap={8} className="home-grid">
            {gridItems.map((item, index) => (
              <Grid.Item key={index}>
                <div className="grid-item" onClick={() => Toast.show(`${item.title} 功能开发中`)}>
                  <div className="grid-icon" style={{ color: item.color }}>
                    {item.icon}
                  </div>
                  <div className="grid-title">{item.title}</div>
                </div>
              </Grid.Item>
            ))}
          </Grid>

          {/* 推荐卡片 */}
          <div className="home-section">
            <h3 className="section-title">🔥 热门推荐</h3>
            <div className="card-list">
              {[1, 2, 3].map(i => (
                <Card key={i} className="recommend-card">
                  <div className="card-content">
                    <div
                      className="card-image"
                      style={{ backgroundColor: ['#1677ff', '#00b578', '#ff8f1f'][i - 1] }}
                    >
                      商品{i}
                    </div>
                    <div className="card-info">
                      <h4>示例商品标题 {i}</h4>
                      <div className="card-tags">
                        <Tag color="primary" fill="outline">
                          热销
                        </Tag>
                        <Tag color="warning" fill="outline">
                          限时
                        </Tag>
                      </div>
                      <div className="card-price">
                        <span className="price">¥{(99 + i * 50).toFixed(2)}</span>
                        <span className="original">¥{(199 + i * 50).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </PullToRefresh>
    </Layout>
  )
}

export default Home

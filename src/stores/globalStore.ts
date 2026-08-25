import { create } from 'zustand'

interface GlobalState {
  // 主题
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void

  // 加载状态
  loading: boolean
  setLoading: (loading: boolean) => void

  // 网络状态
  networkStatus: 'online' | 'offline'
  setNetworkStatus: (status: 'online' | 'offline') => void

  // 底部Tab栏显示
  showTabBar: boolean
  setShowTabBar: (show: boolean) => void
}

export const useGlobalStore = create<GlobalState>(set => ({
  theme: 'light',
  setTheme: theme => set({ theme }),

  loading: false,
  setLoading: loading => set({ loading }),

  networkStatus: 'online',
  setNetworkStatus: networkStatus => set({ networkStatus }),

  showTabBar: true,
  setShowTabBar: showTabBar => set({ showTabBar }),
}))

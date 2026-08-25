import { useEffect, useState } from 'react'
import { Toast } from 'antd-mobile'

export const useNetwork = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      Toast.show({ icon: 'success', content: '网络已恢复' })
    }

    const handleOffline = () => {
      setIsOnline(false)
      Toast.show({ icon: 'fail', content: '网络已断开' })
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return isOnline
}

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import { Toast } from 'antd-mobile'
import { useUserStore } from '@/stores'
import type { ApiResponse } from '@/types'

// 创建 axios 实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求队列（用于取消重复请求）
const pendingMap = new Map<string, AbortController>()

// 生成请求 key
const getRequestKey = (config: AxiosRequestConfig): string => {
  return `${config.method}_${config.url}_${JSON.stringify(config.params || {})}_${JSON.stringify(config.data || {})}`
}

// 添加请求到队列
const addPending = (config: AxiosRequestConfig): void => {
  const key = getRequestKey(config)
  const controller = new AbortController()
  config.signal = controller.signal
  pendingMap.set(key, controller)
}

// 移除请求从队列
const removePending = (config: AxiosRequestConfig): void => {
  const key = getRequestKey(config)
  if (pendingMap.has(key)) {
    pendingMap.delete(key)
  }
}

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 添加 token
    const token = useUserStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 处理重复请求
    removePending(config)
    addPending(config)

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    removePending(response.config)

    const { data } = response

    // 业务状态码处理
    if (data.code !== 200) {
      Toast.show({
        icon: 'fail',
        content: data.message || '请求失败',
      })

      // 登录过期
      if (data.code === 401) {
        useUserStore.getState().logout()
        window.location.href = '/login'
      }

      return Promise.reject(new Error(data.message))
    }

    return response
  },
  (error: AxiosError) => {
    if (error.config) {
      removePending(error.config)
    }

    // 请求被取消
    if (axios.isCancel(error)) {
      console.log('Request canceled:', error.message)
      return Promise.reject(error)
    }

    // 网络错误
    if (!error.response) {
      Toast.show({
        icon: 'fail',
        content: '网络异常，请检查网络连接',
      })
      return Promise.reject(error)
    }

    const status = error.response.status

    switch (status) {
      case 401:
        Toast.show({ icon: 'fail', content: '登录已过期，请重新登录' })
        useUserStore.getState().logout()
        window.location.href = '/login'
        break
      case 403:
        Toast.show({ icon: 'fail', content: '没有权限访问' })
        break
      case 404:
        Toast.show({ icon: 'fail', content: '请求的资源不存在' })
        break
      case 500:
        Toast.show({ icon: 'fail', content: '服务器内部错误' })
        break
      default:
        Toast.show({ icon: 'fail', content: `请求失败 (${status})` })
    }

    return Promise.reject(error)
  }
)

// 封装 GET 请求
export const get = <T = unknown>(
  url: string,
  params?: object,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.get<ApiResponse<T>>(url, { params, ...config }).then(res => res.data.data)
}

// 封装 POST 请求
export const post = <T = unknown>(
  url: string,
  data?: object,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.post<ApiResponse<T>>(url, data, config).then(res => res.data.data)
}

// 封装 PUT 请求
export const put = <T = unknown>(
  url: string,
  data?: object,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.put<ApiResponse<T>>(url, data, config).then(res => res.data.data)
}

// 封装 DELETE 请求
export const del = <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  return request.delete<ApiResponse<T>>(url, config).then(res => res.data.data)
}

export default request

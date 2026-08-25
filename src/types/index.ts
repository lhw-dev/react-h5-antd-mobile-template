// 全局类型定义

// 用户信息
export interface UserInfo {
  id: string
  username: string
  nickname?: string
  avatar?: string
  phone?: string
  email?: string
  roles: string[]
  permissions: string[]
}

// API 响应结构
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  timestamp: number
}

// 分页参数
export interface PageParams {
  page: number
  pageSize: number
}

// 分页响应
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 路由元信息
export interface RouteMeta {
  title: string
  requiresAuth?: boolean
  keepAlive?: boolean
  tabBar?: boolean
  icon?: string
}

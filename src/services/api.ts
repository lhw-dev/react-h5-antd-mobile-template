import { get, post } from './request'
import type { UserInfo, PageResult, PageParams } from '@/types'

// 用户相关
export const userApi = {
  login: (params: { username: string; password: string }) =>
    post<{ token: string; userInfo: UserInfo }>('/auth/login', params),

  getUserInfo: () => get<UserInfo>('/user/info'),

  updateProfile: (data: Partial<UserInfo>) => post<UserInfo>('/user/update', data),
}

// 示例：商品相关
export const goodsApi = {
  getList: (params: PageParams & { keyword?: string }) =>
    get<PageResult<unknown>>('/goods/list', params),

  getDetail: (id: string) => get<unknown>(`/goods/detail/${id}`),
}

export default { userApi, goodsApi }

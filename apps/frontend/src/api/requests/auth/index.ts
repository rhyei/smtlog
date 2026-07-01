import type { ApiRequest, ApiResponse, LoginData, RegisterData, UserDTO } from '@/api'
import { $api } from '@/api'

export type LoginResponse = ApiResponse<{ token: string }>
export const login: ApiRequest<LoginData, LoginResponse> = ({ params, config }) =>
  $api.post('auth/login', { json: params, ...config }).json()

export type RegisterResponse = ApiResponse
export const register: ApiRequest<RegisterData, RegisterResponse> = ({ params, config }) =>
  $api.post('auth/register', { json: params, ...config }).json()

export type GetSessionResponse = ApiResponse<{ user: UserDTO }>
export const getSession: ApiRequest<undefined, GetSessionResponse> = ({ config } = {}) =>
  $api.get('auth/session', config).json()

export type LogoutResponse = ApiResponse
export const logout: ApiRequest<undefined, LogoutResponse> = ({ config } = {}) =>
  $api.post('auth/logout', config).json()

import type { ApiRequest, ApiResponse, DeleteUserData, GetUsersData, UserDTO } from '@/api'
import { $api } from '@/api'

export type GetUsersResponse = ApiResponse<{ users: UserDTO[]; meta: { total: number } }>
export const getUsers: ApiRequest<GetUsersData, GetUsersResponse> = ({ params, config }) =>
  $api.get('users', { searchParams: params as any, ...config }).json()

export type DeleteUserResponse = ApiResponse
export const deleteUser: ApiRequest<DeleteUserData, DeleteUserResponse> = ({ params, config }) =>
  $api.delete(`users/${params.id}`, config).json()

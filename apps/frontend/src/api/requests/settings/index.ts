import type { ApiRequest, ApiResponse, SetSettingData } from '@/api'
import { $api } from '@/api'

export type SetSettingResponse = ApiResponse
export const setSetting: ApiRequest<SetSettingData, SetSettingResponse> = ({ params, config }) =>
  $api.put('settings', { json: params, ...config }).json()

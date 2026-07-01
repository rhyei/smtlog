import type { ApiRequest, ApiResponse } from '@/api'
import { $api } from '@/api'

export type GetDictionaryResponse = ApiResponse<{ boards: string[] }>
export const getDictionary: ApiRequest<undefined, GetDictionaryResponse> = ({ config } = {}) =>
  $api.get('dictionary', config).json()

import ky from 'ky'
import { toast } from 'sonner'
import { config } from '@/config'

export const $api = ky.create({
  prefixUrl: config.api.baseURL,
  hooks: {
    beforeRequest: [
      (request) => {
        const token = localStorage.getItem(config.localStorage.sessionToken)
        if (token) request.headers.set('Authorization', `Bearer ${token}`)
      },
    ],
    beforeError: [
      async (error) => {
        const { response } = error
        let message = error.message
        if (response) {
          try {
            const body = (await response.clone().json()) as { message?: string }
            message = body?.message || message
          } catch {}
        }
        toast.error(message || 'Unexpected Error')
        return error
      },
    ],
  },
})

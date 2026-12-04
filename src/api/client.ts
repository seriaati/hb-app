import ky, { type HTTPError } from 'ky'
import { API_BASE_URL } from '@/lib/constants'

/** Shape of `detail` for errors the frontend needs to tell apart, such as the 403s from accounts/submit. */
export interface ApiErrorDetail {
  code: string
  message: string
}

export async function getApiErrorCode(error: HTTPError): Promise<string | undefined> {
  try {
    const body = await error.response.clone().json() as { detail?: string | ApiErrorDetail }
    return typeof body.detail === 'object' ? body.detail.code : undefined
  } catch {
    return undefined
  }
}

export const apiClient = ky.create({
  prefixUrl: API_BASE_URL,
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
  hooks: {
    beforeError: [
      async (error) => {
        const { response } = error
        if (response) {
          try {
            const body = await response.clone().json() as {
              detail?: string | ApiErrorDetail
              message?: string
            }
            const detail = typeof body.detail === 'string' ? body.detail : body.detail?.message
            error.message = detail ?? body.message ?? error.message
          } catch {
            // ignore parse errors
          }
        }
        return error
      },
    ],
  },
})

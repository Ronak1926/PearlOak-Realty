import axios from 'axios'


export const http = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token) {
      const anyHeaders = config.headers as unknown

      if (
        anyHeaders &&
        typeof anyHeaders === 'object' &&
        'set' in anyHeaders &&
        typeof (anyHeaders as { set?: unknown }).set === 'function'
      ) {
        ;(anyHeaders as { set: (k: string, v: string) => void }).set(
          'Authorization',
          `Bearer ${token}`,
        )
        ;(anyHeaders as { set: (k: string, v: string) => void }).set(
          'x-auth-token',
          token,
        )
        config.headers = anyHeaders as never
      } else {
        config.headers = {
          ...(config.headers as Record<string, unknown> | undefined),
          Authorization: `Bearer ${token}`,
          'x-auth-token': token,
        } as never
      }
    }
  } catch {
    // ignore
  }
  return config
})

export default http

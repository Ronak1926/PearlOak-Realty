import axios from 'axios'


export const http = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? `${window.location.origin}/api`
      : 'http://localhost:3000/api'),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default http

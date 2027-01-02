import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export const api = axios.create({
  baseURL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('arcadia_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

interface ApiErrorBody {
  message?: unknown
  errors?: Record<string, string[] | undefined>
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data
    const fieldError = data?.errors && Object.values(data.errors).flat().find(Boolean)
    if (fieldError) {
      return fieldError
    }
    if (typeof data?.message === 'string' && data.message.trim()) {
      return data.message
    }
    if (!error.response) {
      return 'Cannot reach the API server. Check that the backend is running.'
    }
  }
  return fallback
}

export default api

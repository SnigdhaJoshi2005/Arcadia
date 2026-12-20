export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiErrorPayload {
  message: string
  errors?: Record<string, string[]>
}

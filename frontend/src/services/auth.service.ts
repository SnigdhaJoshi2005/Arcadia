import { api } from './api'
import type { User } from '../types'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  username: string
  email: string
  password: string
}

export interface AuthResult {
  token: string
  user: User
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResult> {
    const { data } = await api.post<AuthResult>('/auth/login', payload)
    return data
  },
  async register(payload: RegisterPayload): Promise<AuthResult> {
    const { data } = await api.post<AuthResult>('/auth/register', payload)
    return data
  },
  async me(): Promise<User> {
    const { data } = await api.get<User>('/auth/me')
    return data
  },
  logout(): void {
    localStorage.removeItem('arcadia_token')
  },
}

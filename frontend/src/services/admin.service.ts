import { api } from './api'
import type { Game, User } from '../types'

export const adminService = {
  async games(): Promise<Game[]> {
    const { data } = await api.get<Game[]>('/admin/games')
    return data
  },
  async createGame(payload: {
    title: string
    description: string
    category: string
    thumbnail?: string
    active?: boolean
  }): Promise<Game> {
    const { data } = await api.post<Game>('/admin/games', payload)
    return data
  },
  async users(): Promise<User[]> {
    const { data } = await api.get<User[]>('/admin/users')
    return data
  },
}

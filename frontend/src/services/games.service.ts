import { api } from './api'
import type { Game } from '../types'

export const gamesService = {
  async list(params?: { search?: string; category?: string }): Promise<Game[]> {
    const { data } = await api.get<Game[]>('/games', { params })
    return data
  },
  async get(id: string): Promise<Game> {
    const { data } = await api.get<Game>(`/games/${id}`)
    return data
  },
}

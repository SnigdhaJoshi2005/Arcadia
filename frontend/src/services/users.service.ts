import { api } from './api'
import type { Achievement, Score, User } from '../types'

export interface ProfileResponse {
  user: User
  stats: {
    gamesPlayed: number
    personalBest: number | string
    totalPoints: number
  }
  achievements: Achievement[]
  history: Score[]
}

export const usersService = {
  async profile(username: string): Promise<ProfileResponse> {
    const { data } = await api.get<ProfileResponse>(`/users/${username}`)
    return data
  },
}

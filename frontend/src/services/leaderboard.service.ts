import { api } from './api'
import type { LeaderboardEntry } from '../types'

export const leaderboardService = {
  async get(gameId: string): Promise<LeaderboardEntry[]> {
    const { data } = await api.get<LeaderboardEntry[]>(`/leaderboard/${gameId}`)
    return data
  },
}

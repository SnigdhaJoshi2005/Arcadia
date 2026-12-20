import { api } from './api'
import type { Score } from '../types'

export interface ScorePayload {
  gameId: string
  score: number
  duration: number
}

export const scoresService = {
  async submit(payload: ScorePayload): Promise<Score> {
    const { data } = await api.post<Score>('/scores', payload)
    return data
  },
  async mine(gameId?: string): Promise<Score[]> {
    const { data } = await api.get<Score[]>('/scores/me', { params: { gameId } })
    return data
  },
}

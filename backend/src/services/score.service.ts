import type { ScoreInput } from '../validators/score.validator'

export const scoreService = {
  async submit(_userId: string, _input: ScoreInput): Promise<never> {
    throw new Error('Score submit service is not implemented yet')
  },
  async history(_userId: string, _gameId?: string): Promise<never> {
    throw new Error('Score history service is not implemented yet')
  },
}

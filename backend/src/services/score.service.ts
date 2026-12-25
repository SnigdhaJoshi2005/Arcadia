import { GameModel } from '../models/Game.model'
import { ScoreModel } from '../models/Score.model'
import { ApiError } from '../utils/ApiError'
import { isPlausibleScore } from '../utils/scoreRules'
import type { ScoreInput } from '../validators/score.validator'
import { achievementService } from './achievement.service'

export const scoreService = {
  async submit(userId: string, input: ScoreInput) {
    const game = await GameModel.findById(input.gameId)
    if (!game) {
      throw new ApiError(404, 'Game not found')
    }
    if (!isPlausibleScore(input.score, input.duration)) {
      throw new ApiError(400, 'Score is not plausible')
    }

    const score = await ScoreModel.create({
      userId,
      gameId: input.gameId,
      score: input.score,
      duration: input.duration,
    })

    await achievementService.evaluate(userId, input.gameId, input.score)
    return score
  },

  async history(userId: string, gameId?: string) {
    const filter: Record<string, unknown> = { userId }
    if (gameId) {
      filter.gameId = gameId
    }
    return ScoreModel.find(filter).sort({ createdAt: -1 }).limit(100)
  },
}

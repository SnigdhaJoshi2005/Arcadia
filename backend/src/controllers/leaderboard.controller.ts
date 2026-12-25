import type { RequestHandler } from 'express'
import { leaderboardService } from '../services/leaderboard.service'
import { asyncHandler } from '../utils/asyncHandler'

export const get: RequestHandler = asyncHandler(async (req, res) => {
  res.json(await leaderboardService.get(req.params.gameId))
})

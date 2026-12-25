import type { RequestHandler } from 'express'
import { ApiError } from '../utils/ApiError'
import { asyncHandler } from '../utils/asyncHandler'
import { scoreService } from '../services/score.service'
import type { ScoreInput } from '../validators/score.validator'

export const submit: RequestHandler = asyncHandler(async (req, res) => {
  if (!req.user) {
    throw new ApiError(401, 'Authentication required')
  }
  const score = await scoreService.submit(req.user.sub, req.body as ScoreInput)
  res.status(201).json(score)
})

export const mine: RequestHandler = asyncHandler(async (req, res) => {
  if (!req.user) {
    throw new ApiError(401, 'Authentication required')
  }
  const gameId = typeof req.query.gameId === 'string' ? req.query.gameId : undefined
  res.json(await scoreService.history(req.user.sub, gameId))
})

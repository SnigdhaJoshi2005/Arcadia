import type { RequestHandler } from 'express'
import { gameService } from '../services/game.service'
import { asyncHandler } from '../utils/asyncHandler'

export const list: RequestHandler = asyncHandler(async (req, res) => {
  const search = typeof req.query.search === 'string' ? req.query.search : undefined
  const category = typeof req.query.category === 'string' ? req.query.category : undefined
  res.json(await gameService.list({ search, category }))
})

export const getById: RequestHandler = asyncHandler(async (req, res) => {
  res.json(await gameService.getById(req.params.id))
})

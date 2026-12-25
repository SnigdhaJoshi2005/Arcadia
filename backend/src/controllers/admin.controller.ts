import type { RequestHandler } from 'express'
import { GameModel } from '../models/Game.model'
import { UserModel } from '../models/User.model'
import { gameService } from '../services/game.service'
import { asyncHandler } from '../utils/asyncHandler'
import type { GameInput } from '../validators/game.validator'

export const games: RequestHandler = asyncHandler(async (_req, res) => {
  res.json(await GameModel.find().sort({ title: 1 }))
})

export const users: RequestHandler = asyncHandler(async (_req, res) => {
  res.json(await UserModel.find().sort({ createdAt: -1 }))
})

export const createGame: RequestHandler = asyncHandler(async (req, res) => {
  res.status(201).json(await gameService.create(req.body as GameInput))
})

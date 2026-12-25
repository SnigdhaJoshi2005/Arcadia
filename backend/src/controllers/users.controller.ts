import type { RequestHandler } from 'express'
import { userService } from '../services/user.service'
import { asyncHandler } from '../utils/asyncHandler'

export const profile: RequestHandler = asyncHandler(async (req, res) => {
  res.json(await userService.profile(req.params.username))
})

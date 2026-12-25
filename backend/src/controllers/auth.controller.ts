import type { RequestHandler } from 'express'
import { ApiError } from '../utils/ApiError'
import { asyncHandler } from '../utils/asyncHandler'
import { authService } from '../services/auth.service'
import type { LoginInput, RegisterInput } from '../validators/auth.validator'

const notImplemented = (name: string): RequestHandler => (_req, res) => {
  res.status(501).json({ message: `${name} endpoint is not implemented yet` })
}

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body as RegisterInput)
  res.status(201).json(result)
})

export const login = asyncHandler(async (req, res) => {
  res.json(await authService.login(req.body as LoginInput))
})

export const me = asyncHandler(async (req, res) => {
  if (!req.user) {
    throw new ApiError(401, 'Authentication required')
  }
  res.json(await authService.me(req.user.sub))
})

export const google = notImplemented('Google sign-in')

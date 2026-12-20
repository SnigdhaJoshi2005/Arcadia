import type { RequestHandler } from 'express'

export const profile: RequestHandler = (_req, res) => {
  res.status(501).json({ message: 'User profile endpoint is not implemented yet' })
}

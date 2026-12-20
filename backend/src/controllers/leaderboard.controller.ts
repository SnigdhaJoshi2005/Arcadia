import type { RequestHandler } from 'express'

export const get: RequestHandler = (_req, res) => {
  res.status(501).json({ message: 'Leaderboard endpoint is not implemented yet' })
}

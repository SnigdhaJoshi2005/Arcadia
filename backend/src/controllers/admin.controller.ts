import type { RequestHandler } from 'express'

const notImplemented = (name: string): RequestHandler => (_req, res) => {
  res.status(501).json({ message: `${name} admin endpoint is not implemented yet` })
}

export const games = notImplemented('Game management')
export const users = notImplemented('User management')

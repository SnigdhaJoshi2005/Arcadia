import type { RequestHandler } from 'express'

const notImplemented = (name: string): RequestHandler => (_req, res) => {
  res.status(501).json({ message: `${name} endpoint is not implemented yet` })
}

export const list = notImplemented('Game list')
export const getById = notImplemented('Game detail')

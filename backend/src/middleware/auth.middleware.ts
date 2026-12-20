import type { RequestHandler } from 'express'
import { verifyToken } from '../utils/jwt'

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization

  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Authentication required' })
    return
  }

  try {
    req.user = verifyToken(header.slice(7))
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

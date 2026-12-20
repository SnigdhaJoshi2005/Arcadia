import type { RequestHandler } from 'express'

const notImplemented = (name: string): RequestHandler => (_req, res) => {
  res.status(501).json({ message: `${name} endpoint is not implemented yet` })
}

export const register = notImplemented('Register')
export const login = notImplemented('Login')
export const google = notImplemented('Google sign-in')
export const me = notImplemented('Current user')

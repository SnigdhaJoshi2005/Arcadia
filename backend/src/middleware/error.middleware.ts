import type { ErrorRequestHandler } from 'express'

interface HttpError extends Error {
  status?: number
}

export const errorMiddleware: ErrorRequestHandler = (error: HttpError, _req, res, _next) => {
  const status = error.status ?? 500
  const message = status >= 500 ? 'Internal server error' : error.message

  if (status >= 500) {
    console.error(error)
  }

  res.status(status).json({ message })
}

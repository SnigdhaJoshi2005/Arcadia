import { env } from './env'

export const corsConfig = {
  origin: env.corsOrigin,
  credentials: true,
}

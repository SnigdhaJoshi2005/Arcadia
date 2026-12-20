import { Router } from 'express'
import { adminRoutes } from './admin.routes'
import { authRoutes } from './auth.routes'
import { gamesRoutes } from './games.routes'
import { leaderboardRoutes } from './leaderboard.routes'
import { scoresRoutes } from './scores.routes'
import { usersRoutes } from './users.routes'

export const routes = Router()

routes.use('/auth', authRoutes)
routes.use('/games', gamesRoutes)
routes.use('/scores', scoresRoutes)
routes.use('/leaderboard', leaderboardRoutes)
routes.use('/users', usersRoutes)
routes.use('/admin', adminRoutes)

import { Router } from 'express'
import { get } from '../controllers/leaderboard.controller'

const router = Router()

router.get('/:gameId', get)

export const leaderboardRoutes = router

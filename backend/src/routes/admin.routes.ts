import { Router } from 'express'
import { createGame, games, users } from '../controllers/admin.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { requireAdmin } from '../middleware/role.middleware'
import { validate } from '../middleware/validate.middleware'
import { gameSchema } from '../validators/game.validator'

const router = Router()

router.use(requireAuth, requireAdmin)
router.get('/games', games)
router.post('/games', validate(gameSchema), createGame)
router.get('/users', users)

export const adminRoutes = router

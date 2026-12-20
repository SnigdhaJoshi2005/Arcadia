import { Router } from 'express'
import { games, users } from '../controllers/admin.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { requireAdmin } from '../middleware/role.middleware'

const router = Router()

router.use(requireAuth, requireAdmin)
router.get('/games', games)
router.get('/users', users)

export const adminRoutes = router

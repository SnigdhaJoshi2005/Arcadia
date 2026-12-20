import { Router } from 'express'
import { google, login, me, register } from '../controllers/auth.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { authRateLimit } from '../middleware/rateLimit.middleware'
import { validate } from '../middleware/validate.middleware'
import { loginSchema, registerSchema } from '../validators/auth.validator'

const router = Router()

router.post('/register', authRateLimit, validate(registerSchema), register)
router.post('/login', authRateLimit, validate(loginSchema), login)
router.post('/google', google)
router.get('/me', requireAuth, me)

export const authRoutes = router

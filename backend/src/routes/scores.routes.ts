import { Router } from 'express'
import { mine, submit } from '../controllers/scores.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { scoreRateLimit } from '../middleware/rateLimit.middleware'
import { validate } from '../middleware/validate.middleware'
import { scoreSchema } from '../validators/score.validator'

const router = Router()

router.post('/', requireAuth, scoreRateLimit, validate(scoreSchema), submit)
router.get('/me', requireAuth, mine)

export const scoresRoutes = router

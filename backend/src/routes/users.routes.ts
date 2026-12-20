import { Router } from 'express'
import { profile } from '../controllers/users.controller'

const router = Router()

router.get('/:username', profile)

export const usersRoutes = router

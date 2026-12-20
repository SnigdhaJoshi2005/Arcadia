import { Router } from 'express'
import { getById, list } from '../controllers/games.controller'

const router = Router()

router.get('/', list)
router.get('/:id', getById)

export const gamesRoutes = router

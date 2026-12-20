import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { corsConfig } from './config/cors'
import { errorMiddleware } from './middleware/error.middleware'
import { notFoundMiddleware } from './middleware/notFound.middleware'
import { routes } from './routes'

const app = express()

app.use(helmet())
app.use(cors(corsConfig))
app.use(express.json({ limit: '1mb' }))
app.use('/api', routes)
app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app

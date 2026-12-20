import app from './app'
import { connectDatabase } from './config/db'
import { env } from './config/env'

async function start(): Promise<void> {
  await connectDatabase()
  app.listen(env.port, () => {
    console.log(`Arcadia API listening on port ${env.port}`)
  })
}

start().catch((error: unknown) => {
  console.error('Failed to start Arcadia API', error)
  process.exit(1)
})

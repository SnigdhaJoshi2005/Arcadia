import dotenv from 'dotenv'

dotenv.config()

process.env.JWT_SECRET = 'test-secret'
if (process.env.MONGO_URI) {
  process.env.MONGO_URI = process.env.MONGO_URI.replace(/\/[^/?]+(\?|$)/, '/arcadia-test$1')
}

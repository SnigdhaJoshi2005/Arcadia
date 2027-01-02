import { AchievementModel } from '../models/Achievement.model'
import { UserModel } from '../models/User.model'

const BRICK_MASTER_SCORE = 450
const SNAKE_CHARMER_SCORE = 200

export const achievementService = {
  async evaluate(userId: string, gameId: string, score: number): Promise<void> {
    const user = await UserModel.findById(userId)
    if (!user) {
      return
    }

    const owned = new Set(user.achievements.map((item) => String(item)))
    const awards: unknown[] = []

    const firstPlay = await AchievementModel.findOne({ name: 'First Play' })
    if (firstPlay && !owned.has(String(firstPlay._id))) {
      awards.push(firstPlay._id)
    }

    const brickMaster = await AchievementModel.findOne({ name: 'Brick Master' })
    if (brickMaster && gameId === 'breakout' && score >= BRICK_MASTER_SCORE && !owned.has(String(brickMaster._id))) {
      awards.push(brickMaster._id)
    }

    const snakeCharmer = await AchievementModel.findOne({ name: 'Snake Charmer' })
    if (snakeCharmer && gameId === 'snake' && score >= SNAKE_CHARMER_SCORE && !owned.has(String(snakeCharmer._id))) {
      awards.push(snakeCharmer._id)
    }

    if (awards.length > 0) {
      await UserModel.updateOne({ _id: userId }, { $addToSet: { achievements: { $each: awards } } })
    }
  },

  async unlocksFor(userId: string): Promise<string[]> {
    const user = await UserModel.findById(userId)
    if (!user) {
      return []
    }
    return user.achievements.map((item) => String(item))
  },
}

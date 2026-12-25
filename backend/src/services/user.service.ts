import { AchievementModel } from '../models/Achievement.model'
import { ScoreModel } from '../models/Score.model'
import { UserModel } from '../models/User.model'
import { ApiError } from '../utils/ApiError'

export const userService = {
  async profile(username: string) {
    const user = await UserModel.findOne({ username })
    if (!user) {
      throw new ApiError(404, 'User not found')
    }

    const [scores, achievements] = await Promise.all([
      ScoreModel.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100),
      AchievementModel.find().sort({ name: 1 }),
    ])

    const owned = new Set(user.achievements.map((item) => String(item)))
    const totalPoints = scores.reduce((sum, entry) => sum + entry.score, 0)
    const personalBest = scores.length > 0 ? Math.max(...scores.map((entry) => entry.score)) : '—'

    return {
      user,
      stats: {
        gamesPlayed: scores.length,
        personalBest,
        totalPoints,
      },
      achievements: achievements.map((achievement) => ({
        id: String(achievement._id),
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        unlocked: owned.has(String(achievement._id)),
      })),
      history: scores,
    }
  },
}

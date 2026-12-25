import type { Types } from 'mongoose'
import { ScoreModel } from '../models/Score.model'

interface LeaderboardRow {
  _id: Types.ObjectId | null
  score: number
  duration: number
  createdAt: Date
  user?: { username: string }
}

export interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  gameId: string
  score: number
  createdAt: Date
}

export const leaderboardService = {
  async get(gameId: string): Promise<LeaderboardEntry[]> {
    const rows = await ScoreModel.aggregate<LeaderboardRow>([
      { $match: { gameId } },
      { $sort: { score: -1, duration: 1, createdAt: 1 } },
      {
        $group: {
          _id: '$userId',
          score: { $first: '$score' },
          duration: { $first: '$duration' },
          createdAt: { $first: '$createdAt' },
        },
      },
      { $sort: { score: -1, duration: 1, createdAt: 1 } },
      { $limit: 50 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
    ])

    return rows.map((row, index) => ({
      rank: index + 1,
      userId: row._id ? String(row._id) : '',
      username: row.user?.username ?? 'Guest',
      gameId,
      score: row.score,
      createdAt: row.createdAt,
    }))
  },
}

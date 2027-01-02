import { connectDatabase, disconnectDatabase } from '../config/db'
import { AchievementModel } from '../models/Achievement.model'
import { GameModel } from '../models/Game.model'
import { UserModel } from '../models/User.model'
import { hashPassword } from '../utils/password'

const games = [
  {
    _id: 'breakout',
    title: 'Breakout',
    description: 'Classic brick-breaking action with a modern arcade glow.',
    category: 'Arcade',
    thumbnail: '',
    active: true,
    featured: true,
    comingSoon: false,
  },
  {
    _id: 'snake',
    title: 'Snake',
    description: 'Grow longer and avoid the walls in this timeless puzzle game.',
    category: 'Puzzle',
    thumbnail: '',
    active: true,
    featured: true,
    comingSoon: false,
  },
  {
    _id: 'space-invaders',
    title: 'Space Invaders',
    description: 'Defend Earth from descending alien waves.',
    category: 'Shooter',
    thumbnail: '',
    active: false,
    featured: false,
    comingSoon: true,
  },
  {
    _id: 'flappy-style',
    title: 'Flappy Flight',
    description: 'Navigate a tiny flyer through narrow gaps.',
    category: 'Arcade',
    thumbnail: '',
    active: false,
    featured: false,
    comingSoon: true,
  },
  {
    _id: 'platformer',
    title: 'Pixel Runner',
    description: 'Jump, collect, and reach the end of each level.',
    category: 'Platformer',
    thumbnail: '',
    active: false,
    featured: false,
    comingSoon: true,
  },
  {
    _id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    description: 'A quick strategy duel on a three-by-three grid.',
    category: 'Puzzle',
    thumbnail: '',
    active: false,
    featured: false,
    comingSoon: true,
  },
]

const achievements = [
  {
    name: 'First Play',
    description: 'Complete your first game.',
    icon: 'star',
  },
  {
    name: 'Brick Master',
    description: 'Clear a full Breakout level.',
    icon: 'grid',
  },
  {
    name: 'Snake Charmer',
    description: 'Score 200 points in Snake.',
    icon: 'snake',
  },
]

async function seed(): Promise<void> {
  for (const game of games) {
    await GameModel.updateOne({ _id: game._id }, { $set: game }, { upsert: true })
  }

  for (const achievement of achievements) {
    await AchievementModel.updateOne(
      { name: achievement.name },
      { $set: achievement },
      { upsert: true },
    )
  }

  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminPassword) {
    await UserModel.updateOne(
      { email: 'admin@arcadia.local' },
      {
        $set: {
          username: 'admin',
          email: 'admin@arcadia.local',
          passwordHash: await hashPassword(adminPassword),
          role: 'admin',
        },
      },
      { upsert: true },
    )
  }

  console.log(`Seeded ${games.length} games, ${achievements.length} achievements`)
  if (adminPassword) {
    console.log('Seeded admin user')
  }
}

async function main(): Promise<void> {
  await connectDatabase()
  try {
    await seed()
  } finally {
    await disconnectDatabase()
  }
}

main().catch((error: unknown) => {
  console.error('Seed failed', error)
  process.exit(1)
})

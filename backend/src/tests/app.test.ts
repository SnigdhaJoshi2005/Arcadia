import request from 'supertest'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import app from '../app'
import { env } from '../config/env'
import { connectDatabase, disconnectDatabase } from '../config/db'
import { AchievementModel } from '../models/Achievement.model'
import { GameModel } from '../models/Game.model'
import { ScoreModel } from '../models/Score.model'
import { UserModel } from '../models/User.model'
import { hashPassword } from '../utils/password'

beforeAll(async () => {
  await connectDatabase()
})

beforeEach(async () => {
  await Promise.all([
    ScoreModel.deleteMany({}),
    UserModel.deleteMany({}),
    GameModel.deleteMany({}),
    AchievementModel.deleteMany({}),
  ])
  await GameModel.create({
    _id: 'breakout',
    title: 'Breakout',
    description: 'Classic brick-breaking action.',
    category: 'Arcade',
    active: true,
    featured: true,
    comingSoon: false,
  })
  await AchievementModel.create({
    name: 'First Play',
    description: 'Complete your first game.',
    icon: 'star',
  })
})

afterAll(async () => {
  await disconnectDatabase()
})

describe('Arcadia API', () => {
  it('returns 404 for unknown routes', async () => {
    const response = await request(app).get('/api/unknown')
    expect(response.status).toBe(404)
  })

  it('lists and retrieves seeded games', async () => {
    const list = await request(app).get('/api/games')
    expect(list.status).toBe(200)
    expect(list.body).toHaveLength(1)
    expect(list.body[0].id).toBe('breakout')

    const detail = await request(app).get('/api/games/breakout')
    expect(detail.status).toBe(200)
    expect(detail.body.title).toBe('Breakout')

    const missing = await request(app).get('/api/games/does-not-exist')
    expect(missing.status).toBe(404)
  })

  it('registers, logs in, and returns the current user', async () => {
    const register = await request(app)
      .post('/api/auth/register')
      .send({ username: 'player1', email: 'player1@example.com', password: 'Password123!' })
    expect(register.status).toBe(201)
    expect(register.body.token).toBeTruthy()
    expect(register.body.user.username).toBe('player1')
    expect(register.body.user.passwordHash).toBeUndefined()

    const duplicate = await request(app)
      .post('/api/auth/register')
      .send({ username: 'player1', email: 'player1@example.com', password: 'Password123!' })
    expect(duplicate.status).toBe(409)

    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'player1@example.com', password: 'Password123!' })
    expect(login.status).toBe(200)
    expect(login.body.token).toBeTruthy()

    const badLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'player1@example.com', password: 'wrong' })
    expect(badLogin.status).toBe(401)

    const me = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${login.body.token}`)
    expect(me.status).toBe(200)
    expect(me.body.id).toBe(register.body.user.id)
  })

  it('submits plausible scores, rejects implausible ones, and builds leaderboard/profile', async () => {
    const register = await request(app)
      .post('/api/auth/register')
      .send({ username: 'player2', email: 'player2@example.com', password: 'Password123!' })
    const token = register.body.token as string

    const unauth = await request(app)
      .post('/api/scores')
      .send({ gameId: 'breakout', score: 120, duration: 30 })
    expect(unauth.status).toBe(401)

    const implausible = await request(app)
      .post('/api/scores')
      .set('Authorization', `Bearer ${token}`)
      .send({ gameId: 'breakout', score: 999999, duration: 10 })
    expect(implausible.status).toBe(400)

    const submitted = await request(app)
      .post('/api/scores')
      .set('Authorization', `Bearer ${token}`)
      .send({ gameId: 'breakout', score: 120, duration: 30 })
    expect(submitted.status).toBe(201)
    expect(submitted.body.score).toBe(120)

    const history = await request(app)
      .get('/api/scores/me')
      .set('Authorization', `Bearer ${token}`)
    expect(history.status).toBe(200)
    expect(history.body).toHaveLength(1)

    const leaderboard = await request(app).get('/api/leaderboard/breakout')
    expect(leaderboard.status).toBe(200)
    expect(leaderboard.body[0]).toMatchObject({ rank: 1, username: 'player2', score: 120 })

    const profile = await request(app).get('/api/users/player2')
    expect(profile.status).toBe(200)
    expect(profile.body.stats.gamesPlayed).toBe(1)
    expect(profile.body.achievements[0].unlocked).toBe(true)
  })

  it('enforces admin role on admin endpoints', async () => {
    const adminHash = await hashPassword('AdminPass123!')
    await UserModel.create({
      username: 'admin',
      email: 'admin@example.com',
      passwordHash: adminHash,
      role: 'admin',
    })
    const register = await request(app)
      .post('/api/auth/register')
      .send({ username: 'regular', email: 'regular@example.com', password: 'Password123!' })

    const forbidden = await request(app)
      .get('/api/admin/games')
      .set('Authorization', `Bearer ${register.body.token}`)
    expect(forbidden.status).toBe(403)

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'AdminPass123!' })
    const adminToken = adminLogin.body.token as string

    const games = await request(app)
      .get('/api/admin/games')
      .set('Authorization', `Bearer ${adminToken}`)
    expect(games.status).toBe(200)
    expect(games.body).toHaveLength(1)

    const created = await request(app)
      .post('/api/admin/games')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'New Game', description: 'A brand new game', category: 'Puzzle' })
    expect(created.status).toBe(201)
    expect(created.body.id).toBe('new-game')

    expect(env.jwtSecret).toBe('test-secret')
  })
})

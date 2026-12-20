import request from 'supertest'
import { describe, expect, it } from 'vitest'
import app from '../app'

describe('Arcadia API skeleton', () => {
  it('returns 404 for unknown routes', async () => {
    const response = await request(app).get('/api/unknown')
    expect(response.status).toBe(404)
  })

  it('exposes the game list route', async () => {
    const response = await request(app).get('/api/games')
    expect(response.status).toBe(501)
  })
})

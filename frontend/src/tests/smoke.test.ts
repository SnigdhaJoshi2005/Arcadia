import { describe, expect, it } from 'vitest'
import { GAME_HEIGHT, GAME_WIDTH } from '../games/breakout/constants'
import { bounceAngle, getBrickPositions, livesAfterLoss, scoreForBricks } from '../games/breakout/logic'
import { gameRegistry } from '../games/registry/gameRegistry'

describe('game registry', () => {
  it('contains breakout', () => {
    expect(gameRegistry.breakout.id).toBe('breakout')
  })
})

describe('breakout logic', () => {
  it('calculates brick score', () => {
    expect(scoreForBricks(4)).toBe(40)
  })

  it('clamps bounce angle', () => {
    expect(bounceAngle(2)).toBeCloseTo(Math.PI / 3)
  })

  it('reduces lives', () => {
    expect(livesAfterLoss(0)).toBe(0)
  })
})

describe('breakout brick layout', () => {
  it('builds the full grid inside the canvas', () => {
    const positions = getBrickPositions()

    expect(positions).toHaveLength(45)
    expect(positions[0]).toMatchObject({ row: 0, column: 0 })
    expect(positions.every(({ x, y }) => x > 0 && x < GAME_WIDTH && y > 0 && y < GAME_HEIGHT)).toBe(true)
  })
})

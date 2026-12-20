import { describe, expect, it } from 'vitest'
import { gameRegistry } from '../games/registry/gameRegistry'
import { bounceAngle, livesAfterLoss, scoreForBricks } from '../games/breakout/logic'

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

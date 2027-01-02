import { describe, expect, it } from 'vitest'
import { GRID_COLUMNS, GRID_ROWS, STARTING_LENGTH } from '../games/snake/constants'
import {
  createInitialSnake,
  isOppositeDirection,
  keyToDirection,
  scoreForFood,
  spawnFood,
  stepSnake,
} from '../games/snake/logic'

describe('snake logic', () => {
  it('creates the initial snake in the middle of the board', () => {
    const snake = createInitialSnake()
    expect(snake).toHaveLength(STARTING_LENGTH)
    expect(snake[0]).toEqual({ x: Math.floor(GRID_COLUMNS / 2), y: Math.floor(GRID_ROWS / 2) })
    expect(snake[1]).toEqual({ x: snake[0].x - 1, y: snake[0].y })
  })

  it('moves without growing when no food is eaten', () => {
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ]
    const result = stepSnake(snake, 'right', { x: 10, y: 10 }, 20, 20)
    expect(result.crashed).toBe(false)
    expect(result.ate).toBe(false)
    expect(result.snake).toEqual([
      { x: 6, y: 5 },
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ])
  })

  it('grows when the head reaches food', () => {
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ]
    const result = stepSnake(snake, 'right', { x: 6, y: 5 }, 20, 20)
    expect(result.crashed).toBe(false)
    expect(result.ate).toBe(true)
    expect(result.snake).toHaveLength(3)
    expect(result.snake[0]).toEqual({ x: 6, y: 5 })
  })

  it('crashes on walls and on its own body', () => {
    const wall = stepSnake([{ x: 9, y: 3 }], 'right', null, 10, 10)
    expect(wall.crashed).toBe(true)
    expect(wall.ate).toBe(false)

    const topWall = stepSnake([{ x: 3, y: 0 }], 'up', null, 10, 10)
    expect(topWall.crashed).toBe(true)

    const loop = [
      { x: 4, y: 4 },
      { x: 5, y: 4 },
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ]
    const self = stepSnake(loop, 'down', null, 10, 10)
    expect(self.crashed).toBe(true)
  })

  it('allows moving into the vacating tail cell', () => {
    const snake = [
      { x: 4, y: 4 },
      { x: 5, y: 4 },
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ]
    const result = stepSnake(snake, 'down', null, 10, 10)
    expect(result.crashed).toBe(false)
    expect(result.snake[0]).toEqual({ x: 4, y: 5 })
  })

  it('rejects opposite directions and maps arrow/WASD keys', () => {
    expect(isOppositeDirection('up', 'down')).toBe(true)
    expect(isOppositeDirection('right', 'down')).toBe(false)
    expect(keyToDirection('ArrowUp')).toBe('up')
    expect(keyToDirection('w')).toBe('up')
    expect(keyToDirection('a')).toBe('left')
    expect(keyToDirection('S')).toBe('down')
    expect(keyToDirection('d')).toBe('right')
    expect(keyToDirection('Enter')).toBeNull()
  })

  it('spawns food only on free cells and returns null on a full board', () => {
    const snake = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
    ]
    const food = spawnFood(snake, 2, 2, () => 0)
    expect(food).toEqual({ x: 0, y: 1 })

    const full = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ]
    expect(spawnFood(full, 2, 2)).toBeNull()
  })

  it('scores 10 points per food eaten', () => {
    expect(scoreForFood(0)).toBe(0)
    expect(scoreForFood(20)).toBe(200)
  })
})

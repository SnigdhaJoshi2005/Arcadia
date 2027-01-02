import { GRID_COLUMNS, GRID_ROWS, POINTS_PER_FOOD, STARTING_LENGTH } from './constants'

export type Direction = 'up' | 'down' | 'left' | 'right'

export interface Point {
  x: number
  y: number
}

export interface StepResult {
  snake: Point[]
  ate: boolean
  crashed: boolean
}

export const INITIAL_DIRECTION: Direction = 'right'

export function createInitialSnake(
  columns = GRID_COLUMNS,
  rows = GRID_ROWS,
  length = STARTING_LENGTH,
): Point[] {
  const headX = Math.floor(columns / 2)
  const headY = Math.floor(rows / 2)
  return Array.from({ length }, (_, index) => ({ x: headX - index, y: headY }))
}

export function isOppositeDirection(current: Direction, next: Direction): boolean {
  return (
    (current === 'up' && next === 'down') ||
    (current === 'down' && next === 'up') ||
    (current === 'left' && next === 'right') ||
    (current === 'right' && next === 'left')
  )
}

export function keyToDirection(key: string): Direction | null {
  switch (key.toLowerCase()) {
    case 'arrowup':
    case 'w':
      return 'up'
    case 'arrowdown':
    case 's':
      return 'down'
    case 'arrowleft':
    case 'a':
      return 'left'
    case 'arrowright':
    case 'd':
      return 'right'
    default:
      return null
  }
}

export function nextHead(head: Point, direction: Direction): Point {
  switch (direction) {
    case 'up':
      return { x: head.x, y: head.y - 1 }
    case 'down':
      return { x: head.x, y: head.y + 1 }
    case 'left':
      return { x: head.x - 1, y: head.y }
    case 'right':
      return { x: head.x + 1, y: head.y }
  }
}

export function isOutOfBounds(point: Point, columns = GRID_COLUMNS, rows = GRID_ROWS): boolean {
  return point.x < 0 || point.x >= columns || point.y < 0 || point.y >= rows
}

export function stepSnake(
  snake: Point[],
  direction: Direction,
  food: Point | null,
  columns = GRID_COLUMNS,
  rows = GRID_ROWS,
): StepResult {
  if (snake.length === 0) {
    return { snake: [], ate: false, crashed: true }
  }

  const head = nextHead(snake[0], direction)
  if (isOutOfBounds(head, columns, rows)) {
    return { snake, ate: false, crashed: true }
  }

  const ate = food !== null && head.x === food.x && head.y === food.y
  const bodyToCheck = ate ? snake : snake.slice(0, -1)
  if (bodyToCheck.some((segment) => segment.x === head.x && segment.y === head.y)) {
    return { snake, ate: false, crashed: true }
  }

  return {
    snake: [head, ...(ate ? snake : snake.slice(0, -1))],
    ate,
    crashed: false,
  }
}

export function spawnFood(
  snake: Point[],
  columns = GRID_COLUMNS,
  rows = GRID_ROWS,
  random: () => number = Math.random,
): Point | null {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`))
  const free: Point[] = []

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        free.push({ x, y })
      }
    }
  }

  if (free.length === 0) {
    return null
  }

  return free[Math.floor(random() * free.length)]
}

export function scoreForFood(foodEaten: number, pointsPerFood = POINTS_PER_FOOD): number {
  return Math.max(0, foodEaten) * pointsPerFood
}

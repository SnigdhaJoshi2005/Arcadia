import { BRICK_HEIGHT, BRICK_WIDTH } from './constants'

export const brickLayout = {
  rows: 5,
  columns: 9,
  gap: 6,
  offsetX: 70,
  offsetY: 90,
}

export interface BrickPosition {
  x: number
  y: number
  row: number
  column: number
}

export function getBrickPositions(): BrickPosition[] {
  const positions: BrickPosition[] = []

  for (let row = 0; row < brickLayout.rows; row += 1) {
    for (let column = 0; column < brickLayout.columns; column += 1) {
      positions.push({
        x: brickLayout.offsetX + column * (BRICK_WIDTH + brickLayout.gap) + BRICK_WIDTH / 2,
        y: brickLayout.offsetY + row * (BRICK_HEIGHT + brickLayout.gap) + BRICK_HEIGHT / 2,
        row,
        column,
      })
    }
  }

  return positions
}

export function scoreForBricks(bricks: number, pointsPerBrick = 10): number {
  return Math.max(0, bricks) * pointsPerBrick
}

export function bounceAngle(offset: number, maxAngle = Math.PI / 3): number {
  const clamped = Math.max(-1, Math.min(1, offset))
  return clamped * maxAngle
}

export function livesAfterLoss(lives: number): number {
  return Math.max(0, lives - 1)
}

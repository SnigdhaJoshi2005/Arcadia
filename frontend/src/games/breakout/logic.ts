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

import { createBreakoutGame } from '../breakout/BreakoutGame'
import { createSnakeGame } from '../snake/SnakeGame'
import type { GameFactory } from '../types'

export const gameFactories: Record<string, GameFactory> = {
  breakout: createBreakoutGame,
  snake: createSnakeGame,
}

export function getGameFactory(id: string | undefined): GameFactory | undefined {
  return id ? gameFactories[id] : undefined
}

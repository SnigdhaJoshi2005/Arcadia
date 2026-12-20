import { createBreakoutGame } from '../breakout/BreakoutGame'
import type { GameFactory } from '../types'

export const gameFactories: Record<string, GameFactory> = {
  breakout: createBreakoutGame,
}

export function getGameFactory(id: string | undefined): GameFactory | undefined {
  return id ? gameFactories[id] : undefined
}

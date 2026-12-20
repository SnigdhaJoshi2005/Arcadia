export interface GameResult {
  score: number
  duration: number
}

export interface GameCallbacks {
  onGameOver: (result: GameResult) => void
  onScoreChange?: (score: number) => void
}

export interface GameInstance {
  destroy: () => void
}

export type GameFactory = (parent: HTMLElement, callbacks: GameCallbacks) => GameInstance

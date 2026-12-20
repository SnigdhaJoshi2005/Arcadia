import type { GameInput } from '../validators/game.validator'

export const gameService = {
  async list(): Promise<never> {
    throw new Error('Game list service is not implemented yet')
  },
  async getById(_id: string): Promise<never> {
    throw new Error('Game detail service is not implemented yet')
  },
  async create(_input: GameInput): Promise<never> {
    throw new Error('Game create service is not implemented yet')
  },
}

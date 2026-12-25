import { GameModel } from '../models/Game.model'
import { ApiError } from '../utils/ApiError'
import type { GameInput } from '../validators/game.validator'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const gameService = {
  async list(params?: { search?: string; category?: string }) {
    const filter: Record<string, unknown> = {}
    if (params?.search?.trim()) {
      const escaped = params.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      filter.title = { $regex: escaped, $options: 'i' }
    }
    if (params?.category && params.category !== 'All') {
      filter.category = params.category
    }
    return GameModel.find(filter).sort({ featured: -1, title: 1 })
  },

  async getById(id: string) {
    const game = await GameModel.findById(id)
    if (!game) {
      throw new ApiError(404, 'Game not found')
    }
    return game
  },

  async create(input: GameInput) {
    const id = slugify(input.title)
    if (!id) {
      throw new ApiError(400, 'Game title must produce a valid id')
    }
    const existing = await GameModel.findById(id)
    if (existing) {
      throw new ApiError(409, 'A game with this title already exists')
    }
    return GameModel.create({
      _id: id,
      title: input.title,
      description: input.description,
      category: input.category,
      thumbnail: input.thumbnail ?? '',
      active: input.active ?? true,
      featured: false,
      comingSoon: false,
    })
  },
}

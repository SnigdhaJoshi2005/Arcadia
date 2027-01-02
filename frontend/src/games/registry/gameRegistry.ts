export interface RegistryEntry {
  id: string
  title: string
  category: string
  description: string
  thumbnail: string
  comingSoon: boolean
}

export const gameRegistry: Record<string, RegistryEntry> = {
  breakout: {
    id: 'breakout',
    title: 'Breakout',
    category: 'Arcade',
    description: 'Classic brick-breaking action with a modern arcade glow.',
    thumbnail: '',
    comingSoon: false,
  },
  snake: {
    id: 'snake',
    title: 'Snake',
    category: 'Puzzle',
    description: 'Grow longer and avoid the walls in this timeless puzzle game.',
    thumbnail: '',
    comingSoon: false,
  },
}

export function getGame(id: string | undefined): RegistryEntry | undefined {
  return id ? gameRegistry[id] : undefined
}

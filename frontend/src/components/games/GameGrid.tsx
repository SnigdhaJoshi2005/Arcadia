import type { Game } from '../../types'
import { GameCard } from './GameCard'

export function GameGrid({ games }: { games: Game[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  )
}

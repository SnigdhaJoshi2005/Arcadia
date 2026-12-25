import { useEffect, useState } from 'react'
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { gamesService } from '../services/games.service'
import { leaderboardService } from '../services/leaderboard.service'
import type { Game, LeaderboardEntry } from '../types'

export function LeaderboardPage() {
  const [games, setGames] = useState<Game[]>([])
  const [gameId, setGameId] = useState('breakout')
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])

  useEffect(() => {
    gamesService
      .list()
      .then((list) => setGames(list.filter((game) => !game.comingSoon)))
      .catch(() => setGames([]))
  }, [])

  useEffect(() => {
    leaderboardService
      .get(gameId)
      .then(setEntries)
      .catch(() => setEntries([]))
  }, [gameId])

  return (
    <PagePlaceholder title="Leaderboard" description="Global rankings for every game in the arcade.">
      {games.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {games.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => setGameId(game.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                gameId === game.id
                  ? 'bg-arcade-accent text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {game.title}
            </button>
          ))}
        </div>
      ) : null}
      <LeaderboardTable entries={entries} />
    </PagePlaceholder>
  )
}

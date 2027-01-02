import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { prefetchGamePlayerPage } from '../app/prefetch'
import { GameGrid } from '../components/games/GameGrid'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { gamesService } from '../services/games.service'
import type { Game } from '../types'

export function HomePage() {
  const [featured, setFeatured] = useState<Game[]>([])

  useEffect(() => {
    gamesService
      .list()
      .then((games) => setFeatured(games.filter((game) => game.featured)))
      .catch(() => setFeatured([]))

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(prefetchGamePlayerPage, { timeout: 2000 })
      return () => window.cancelIdleCallback(idleId)
    }
    const timerId = window.setTimeout(prefetchGamePlayerPage, 300)
    return () => window.clearTimeout(timerId)
  }, [])

  return (
    <PagePlaceholder
      title="Welcome to Arcadia"
      description="Instant browser games, one account, one score history, and one leaderboard."
    >
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-cyan-500/10 p-8 sm:p-12">
        <h2 className="max-w-xl text-2xl font-semibold sm:text-3xl">Jump straight into Breakout.</h2>
        <p className="mt-3 max-w-xl text-slate-300">
          Play as a guest or sign up to keep every score and climb the global ranks.
        </p>
        <Link
          to="/games/breakout"
          onMouseEnter={prefetchGamePlayerPage}
          onFocus={prefetchGamePlayerPage}
          className="mt-6 inline-flex rounded-lg bg-arcade-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500"
        >
          Play Breakout
        </Link>
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Featured games</h2>
        <GameGrid games={featured} />
      </section>
    </PagePlaceholder>
  )
}

import { Link } from 'react-router-dom'
import { prefetchGamePlayerPage } from '../../app/prefetch'
import type { Game } from '../../types'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      to={`/games/${game.id}`}
      onMouseEnter={prefetchGamePlayerPage}
      onFocus={prefetchGamePlayerPage}
      className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-arcade-cyan"
    >
      <Card className="h-full transition hover:-translate-y-1 hover:border-arcade-accent/50">
        <div className="flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-500/10 text-3xl font-black text-white/80">
          {game.title.slice(0, 1)}
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{game.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{game.category}</p>
          </div>
          {game.comingSoon ? <Badge tone="muted">Soon</Badge> : <Badge>Play now</Badge>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{game.description}</p>
      </Card>
    </Link>
  )
}

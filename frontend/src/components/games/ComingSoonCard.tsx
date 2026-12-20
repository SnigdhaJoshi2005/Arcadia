import type { Game } from '../../types'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

export function ComingSoonCard({ game }: { game: Game }) {
  return (
    <Card className="opacity-70">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">{game.title}</h3>
        <Badge tone="muted">Coming soon</Badge>
      </div>
      <p className="mt-2 text-sm text-slate-400">{game.description}</p>
    </Card>
  )
}

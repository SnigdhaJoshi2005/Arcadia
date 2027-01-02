import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { useAuth } from '../context/AuthContext'
import { getGameFactory } from '../games/registry/gameFactories'
import { getGame } from '../games/registry/gameRegistry'
import type { GameResult } from '../games/types'
import { useGame } from '../hooks/useGame'
import { scoresService } from '../services/scores.service'

export function GamePlayerPage() {
  const { gameId } = useParams()
  const game = getGame(gameId)
  const factory = getGameFactory(gameId)
  const { user } = useAuth()
  const [lastResult, setLastResult] = useState<GameResult | null>(null)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'guest' | 'error'>('idle')

  const canvasRef = useGame(factory, {
    onGameOver: (result) => {
      setLastResult(result)
      if (!gameId || !user) {
        setSaveState('guest')
        return
      }
      setSaveState('saving')
      scoresService
        .submit({ gameId, score: result.score, duration: result.duration })
        .then(() => setSaveState('saved'))
        .catch(() => setSaveState('error'))
    },
  })

  if (!game) {
    return (
      <PagePlaceholder title="Game not found" description="This game is not in the registry yet." />
    )
  }

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{game.title}</h1>
        <p className="text-sm text-slate-400">{game.description}</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-arcade-panel shadow-xl shadow-black/20">
          {factory ? (
            <div ref={canvasRef} className="aspect-[4/3] w-full" />
          ) : (
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center text-center">
              <div className="text-4xl font-black text-white/20">{game.title.slice(0, 1)}</div>
              <p className="mt-3 text-sm text-slate-400">This game is coming soon.</p>
            </div>
          )}
        </div>
        <Card className="space-y-4">
          <Badge tone={game.comingSoon ? 'muted' : 'success'}>{game.comingSoon ? 'Coming soon' : 'Ready'}</Badge>
          <h2 className="text-lg font-semibold">Score panel</h2>
          {lastResult ? (
            <div className="space-y-1 text-sm">
              <p className="text-slate-400">Last score</p>
              <p className="text-2xl font-bold text-white">{lastResult.score.toLocaleString()}</p>
              <p className="text-slate-400">Duration: {Math.round(lastResult.duration)}s</p>
              <p className="pt-2 text-xs text-arcade-cyan">
                {saveState === 'saving' && 'Saving score...'}
                {saveState === 'saved' && 'Score saved to your account.'}
                {saveState === 'guest' && 'Sign in to save this score and join the leaderboard.'}
                {saveState === 'error' && 'Could not save score. Please try again.'}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">Score, lives, and controls will appear here once gameplay is active.</p>
          )}
        </Card>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import type { GameCallbacks, GameFactory, GameInstance } from '../games/types'

export function useGame(factory: GameFactory | undefined, callbacks: GameCallbacks) {
  const containerRef = useRef<HTMLDivElement>(null)
  const callbacksRef = useRef(callbacks)
  callbacksRef.current = callbacks

  useEffect(() => {
    if (!factory || !containerRef.current) {
      return
    }

    let cancelled = false
    let instance: GameInstance | undefined
    const frame = requestAnimationFrame(() => {
      if (cancelled || !containerRef.current) {
        return
      }
      instance = factory(containerRef.current, {
        onGameOver: (result) => callbacksRef.current.onGameOver(result),
        onScoreChange: (score) => callbacksRef.current.onScoreChange?.(score),
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      instance?.destroy()
    }
  }, [factory])

  return containerRef
}

import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-arcade-panel p-5 shadow-xl shadow-black/20 ${className}`}>
      {children}
    </div>
  )
}

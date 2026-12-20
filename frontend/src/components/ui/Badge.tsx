import type { ReactNode } from 'react'

type Tone = 'accent' | 'muted' | 'success'

interface BadgeProps {
  children: ReactNode
  tone?: Tone
}

const tones: Record<Tone, string> = {
  accent: 'bg-violet-500/15 text-violet-300 ring-violet-400/30',
  muted: 'bg-white/5 text-slate-300 ring-white/10',
  success: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
}

export function Badge({ children, tone = 'accent' }: BadgeProps) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>{children}</span>
}

import type { Achievement } from '../../types'

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <div className={`rounded-xl border p-4 ${achievement.unlocked ? 'border-arcade-accent/40 bg-arcade-accent/10' : 'border-white/10 bg-white/5 opacity-60'}`}>
      <div className="text-2xl">{achievement.icon}</div>
      <h3 className="mt-2 font-semibold">{achievement.name}</h3>
      <p className="mt-1 text-sm text-slate-400">{achievement.description}</p>
    </div>
  )
}

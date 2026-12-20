import { AchievementCard } from '../components/profile/AchievementCard'
import { HistoryTable } from '../components/profile/HistoryTable'
import { StatCard } from '../components/profile/StatCard'
import { Card } from '../components/ui/Card'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import type { Achievement } from '../types'

const achievements: Achievement[] = [
  { id: 'first-game', name: 'First Play', description: 'Complete your first game.', icon: '★', unlocked: false },
  { id: 'brick-master', name: 'Brick Master', description: 'Clear a full Breakout level.', icon: '◆', unlocked: false },
]

export function ProfilePage() {
  return (
    <PagePlaceholder title="Player Profile" description="Your statistics, achievements, and recent scores.">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Games played" value={0} />
        <StatCard label="Personal best" value="—" />
        <StatCard label="Total points" value={0} />
      </div>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Achievements</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Score history</h2>
        <HistoryTable scores={[]} />
      </Card>
    </PagePlaceholder>
  )
}

import { useEffect, useState } from 'react'
import { AchievementCard } from '../components/profile/AchievementCard'
import { HistoryTable } from '../components/profile/HistoryTable'
import { StatCard } from '../components/profile/StatCard'
import { Card } from '../components/ui/Card'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { useAuth } from '../context/AuthContext'
import { usersService, type ProfileResponse } from '../services/users.service'

export function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<ProfileResponse | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      return
    }
    usersService
      .profile(user.username)
      .then(setProfile)
      .catch(() => setError('Could not load your profile.'))
  }, [user])

  if (error) {
    return <p className="text-sm text-rose-400">{error}</p>
  }

  if (!profile) {
    return <p className="text-slate-400">Loading profile...</p>
  }

  return (
    <PagePlaceholder title="Player Profile" description="Your statistics, achievements, and recent scores.">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Games played" value={profile.stats.gamesPlayed} />
        <StatCard label="Personal best" value={profile.stats.personalBest} />
        <StatCard label="Total points" value={profile.stats.totalPoints} />
      </div>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Achievements</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Score history</h2>
        <HistoryTable scores={profile.history} />
      </Card>
    </PagePlaceholder>
  )
}

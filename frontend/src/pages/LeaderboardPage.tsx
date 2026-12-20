import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'

export function LeaderboardPage() {
  return (
    <PagePlaceholder title="Leaderboard" description="Global rankings for every game in the arcade.">
      <LeaderboardTable entries={[]} />
    </PagePlaceholder>
  )
}

import type { LeaderboardEntry } from '../../types'

export function LeaderboardTable({ entries }: { entries: LeaderboardEntry[] }) {
  if (entries.length === 0) {
    return <p className="text-sm text-slate-400">No scores yet. Be the first to play.</p>
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-slate-400">
          <tr>
            <th className="px-4 py-3">Rank</th>
            <th className="px-4 py-3">Player</th>
            <th className="px-4 py-3">Game</th>
            <th className="px-4 py-3">Score</th>
            <th className="px-4 py-3">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {entries.map((entry) => (
            <tr key={`${entry.userId}-${entry.createdAt}-${entry.rank}`}>
              <td className="px-4 py-3 font-semibold text-arcade-cyan">#{entry.rank}</td>
              <td className="px-4 py-3">{entry.username}</td>
              <td className="px-4 py-3 text-slate-400">{entry.gameId}</td>
              <td className="px-4 py-3 font-semibold">{entry.score.toLocaleString()}</td>
              <td className="px-4 py-3 text-slate-400">{new Date(entry.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

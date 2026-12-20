import type { Score } from '../../types'

export function HistoryTable({ scores }: { scores: Score[] }) {
  if (scores.length === 0) {
    return <p className="text-sm text-slate-400">No score history yet.</p>
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-slate-400">
          <tr>
            <th className="px-4 py-3">Game</th>
            <th className="px-4 py-3">Score</th>
            <th className="px-4 py-3">Duration</th>
            <th className="px-4 py-3">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {scores.map((score) => (
            <tr key={score.id}>
              <td className="px-4 py-3">{score.gameId}</td>
              <td className="px-4 py-3 font-semibold">{score.score.toLocaleString()}</td>
              <td className="px-4 py-3 text-slate-400">{Math.round(score.duration)}s</td>
              <td className="px-4 py-3 text-slate-400">{new Date(score.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const MAX_SCORE_PER_MINUTE = 6000

export function isPlausibleScore(score: number, durationSeconds: number): boolean {
  if (!Number.isFinite(score) || score < 0 || !Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return false
  }

  const limit = Math.max(100, (durationSeconds / 60) * MAX_SCORE_PER_MINUTE)
  return score <= limit
}

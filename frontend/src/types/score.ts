export interface Score {
  id: string
  userId: string | null
  gameId: string
  score: number
  duration: number
  createdAt: string
}

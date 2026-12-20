import { z } from 'zod'

export const scoreSchema = z.object({
  gameId: z.string().trim().min(1),
  score: z.number().min(0),
  duration: z.number().gt(0),
})

export type ScoreInput = z.infer<typeof scoreSchema>

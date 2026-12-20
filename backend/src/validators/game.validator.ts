import { z } from 'zod'

export const gameSchema = z.object({
  title: z.string().trim().min(2).max(80),
  description: z.string().trim().min(5).max(500),
  category: z.string().trim().min(2).max(40),
  thumbnail: z.string().trim().optional(),
  active: z.boolean().optional(),
})

export type GameInput = z.infer<typeof gameSchema>

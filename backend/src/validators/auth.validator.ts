import { z } from 'zod'

const email = z
  .string()
  .trim()
  .min(3)
  .refine((value) => value.includes('@') && value.includes('.'), 'Invalid email address')

export const registerSchema = z.object({
  username: z.string().trim().min(3).max(30),
  email,
  password: z.string().min(8).max(72),
})

export const loginSchema = z.object({
  email,
  password: z.string().min(1),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

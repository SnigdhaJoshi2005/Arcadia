import type { LoginInput, RegisterInput } from '../validators/auth.validator'

export const authService = {
  async register(_input: RegisterInput): Promise<never> {
    throw new Error('Auth register service is not implemented yet')
  },
  async login(_input: LoginInput): Promise<never> {
    throw new Error('Auth login service is not implemented yet')
  },
}

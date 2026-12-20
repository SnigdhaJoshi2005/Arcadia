export const userService = {
  async profile(_username: string): Promise<never> {
    throw new Error('User profile service is not implemented yet')
  },
}

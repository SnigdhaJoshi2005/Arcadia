import { api } from './api'
import type { User } from '../types'

export const usersService = {
  async profile(username: string): Promise<User> {
    const { data } = await api.get<User>(`/users/${username}`)
    return data
  },
}

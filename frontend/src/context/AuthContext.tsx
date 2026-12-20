import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { storage } from '../services/storage.service'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  login: (user: User, token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => storage.get<User | null>('user', null))

  const login = (nextUser: User, token: string) => {
    localStorage.setItem('arcadia_token', token)
    storage.set('user', nextUser)
    setUser(nextUser)
  }

  const logout = () => {
    localStorage.removeItem('arcadia_token')
    storage.remove('user')
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

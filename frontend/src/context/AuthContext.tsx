import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authService } from '../services/auth.service'
import { storage } from '../services/storage.service'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (user: User, token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => storage.get<User | null>('user', null))
  const [loading, setLoading] = useState<boolean>(() => Boolean(localStorage.getItem('arcadia_token')))

  useEffect(() => {
    if (!localStorage.getItem('arcadia_token')) {
      return
    }

    let active = true
    authService
      .me()
      .then((current) => {
        if (active) {
          setUser(current)
          storage.set('user', current)
        }
      })
      .catch(() => {
        authService.logout()
        storage.remove('user')
        if (active) {
          setUser(null)
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const login = (nextUser: User, token: string) => {
    localStorage.setItem('arcadia_token', token)
    storage.set('user', nextUser)
    setUser(nextUser)
    setLoading(false)
  }

  const logout = () => {
    authService.logout()
    storage.remove('user')
    setUser(null)
    setLoading(false)
  }

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

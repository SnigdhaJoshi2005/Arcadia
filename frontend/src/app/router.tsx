import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { Layout } from '../components/layout/Layout'
import { AdminPage } from '../pages/AdminPage'
import { GamesPage } from '../pages/GamesPage'
import { HomePage } from '../pages/HomePage'
import { LeaderboardPage } from '../pages/LeaderboardPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProfilePage } from '../pages/ProfilePage'
import { RegisterPage } from '../pages/RegisterPage'
import { loadGamePlayerPage } from './prefetch'

const GamePlayerPage = lazy(() =>
  loadGamePlayerPage().then((module) => ({ default: module.GamePlayerPage })),
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'games', element: <GamesPage /> },
      {
        path: 'games/:gameId',
        element: (
          <Suspense
            fallback={
              <div className="flex min-h-96 items-center justify-center rounded-2xl border border-white/10 bg-arcade-panel">
                <div className="flex flex-col items-center gap-3 text-sm text-slate-400">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-arcade-cyan" />
                  Loading game...
                </div>
              </div>
            }
          >
            <GamePlayerPage />
          </Suspense>
        ),
      },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'leaderboard', element: <LeaderboardPage /> },
      { path: 'profile', element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
      { path: 'admin', element: <ProtectedRoute><AdminPage /></ProtectedRoute> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

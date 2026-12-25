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

const GamePlayerPage = lazy(() =>
  import('../pages/GamePlayerPage').then((module) => ({ default: module.GamePlayerPage })),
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
          <Suspense fallback={<p className="text-slate-400">Loading game...</p>}>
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

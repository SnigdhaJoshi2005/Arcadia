import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { useAuth } from '../context/AuthContext'
import { adminService } from '../services/admin.service'
import type { Game, User } from '../types'

export function AdminPage() {
  const { user } = useAuth()
  const [games, setGames] = useState<Game[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState('')

  const load = () => {
    Promise.all([adminService.games(), adminService.users()])
      .then(([nextGames, nextUsers]) => {
        setGames(nextGames)
        setUsers(nextUsers)
        setError('')
      })
      .catch(() => setError('Could not load admin data.'))
  }

  useEffect(() => {
    load()
  }, [])

  const createGame = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    try {
      await adminService.createGame({
        title: String(form.get('title') ?? ''),
        description: String(form.get('description') ?? ''),
        category: String(form.get('category') ?? ''),
      })
      formElement.reset()
      load()
    } catch {
      setError('Could not create game.')
    }
  }

  if (user?.role !== 'admin') {
    return (
      <PagePlaceholder title="Admin Dashboard" description="Manage games, users, and achievements from one place.">
        <p className="text-sm text-slate-400">Admin access required.</p>
      </PagePlaceholder>
    )
  }

  return (
    <PagePlaceholder title="Admin Dashboard" description="Manage games, users, and achievements from one place.">
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Games ({games.length})</h2>
        <ul className="space-y-2 text-sm">
          {games.map((game) => (
            <li key={game.id} className="flex justify-between border-b border-white/5 py-1">
              <span>{game.title}</span>
              <span className="text-slate-400">{game.category}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Add game</h2>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={createGame}>
          <Input label="Title" name="title" required />
          <Input label="Category" name="category" required />
          <div className="sm:col-span-2">
            <Input label="Description" name="description" required />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit">Create game</Button>
          </div>
        </form>
      </Card>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Users ({users.length})</h2>
        <ul className="space-y-2 text-sm">
          {users.map((entry) => (
            <li key={entry.id} className="flex justify-between border-b border-white/5 py-1">
              <span>{entry.username}</span>
              <span className="text-slate-400">{entry.email}</span>
            </li>
          ))}
        </ul>
      </Card>
    </PagePlaceholder>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { CategoryFilter } from '../components/games/CategoryFilter'
import { GameGrid } from '../components/games/GameGrid'
import { SearchBar } from '../components/games/SearchBar'
import { EmptyState } from '../components/ui/EmptyState'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { useDebounce } from '../hooks/useDebounce'
import { gamesService } from '../services/games.service'
import type { Game } from '../types'

export function GamesPage() {
  const [allGames, setAllGames] = useState<Game[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const debouncedSearch = useDebounce(search)

  useEffect(() => {
    gamesService
      .list()
      .then(setAllGames)
      .catch(() => setAllGames([]))
  }, [])

  const categories = useMemo(() => ['All', ...new Set(allGames.map((game) => game.category))], [allGames])

  const games = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return allGames.filter((game) => {
      const matchesSearch = !query || game.title.toLowerCase().includes(query)
      const matchesCategory = category === 'All' || game.category === category
      return matchesSearch && matchesCategory
    })
  }, [allGames, debouncedSearch, category])

  return (
    <PagePlaceholder title="Game Library" description="Browse the arcade, filter by category, and find your next game.">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
      </div>
      {games.length > 0 ? (
        <GameGrid games={games} />
      ) : (
        <EmptyState title="No games found" description="Try a different search or category." />
      )}
    </PagePlaceholder>
  )
}

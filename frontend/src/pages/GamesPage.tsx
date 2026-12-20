import { useMemo, useState } from 'react'
import { CategoryFilter } from '../components/games/CategoryFilter'
import { GameGrid } from '../components/games/GameGrid'
import { SearchBar } from '../components/games/SearchBar'
import { EmptyState } from '../components/ui/EmptyState'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { seedGames } from '../data/seed'
import { useDebounce } from '../hooks/useDebounce'

export function GamesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const debouncedSearch = useDebounce(search)

  const categories = useMemo(() => ['All', ...new Set(seedGames.map((game) => game.category))], [])

  const games = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return seedGames.filter((game) => {
      const matchesSearch = !query || game.title.toLowerCase().includes(query)
      const matchesCategory = category === 'All' || game.category === category
      return matchesSearch && matchesCategory
    })
  }, [debouncedSearch, category])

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

interface CategoryFilterProps {
  categories: string[]
  value: string
  onChange: (value: string) => void
}

export function CategoryFilter({ categories, value, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          aria-pressed={value === category}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            value === category ? 'bg-arcade-accent text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

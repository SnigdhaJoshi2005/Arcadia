export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search games"
      aria-label="Search games"
      className="w-full rounded-lg border border-white/10 bg-arcade-panel px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-arcade-accent focus:outline-none"
    />
  )
}

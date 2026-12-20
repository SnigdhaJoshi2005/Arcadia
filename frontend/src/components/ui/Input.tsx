import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({ label, error, id, ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        aria-invalid={Boolean(error)}
        className="w-full rounded-lg border border-white/10 bg-arcade-panel px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-arcade-accent focus:outline-none"
      />
      {error ? <p className="text-xs text-rose-400">{error}</p> : null}
    </div>
  )
}

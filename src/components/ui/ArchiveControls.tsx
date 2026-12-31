'use client'

import { useId } from 'react'
import clsx from 'clsx'
import { Search } from 'lucide-react'

export function SearchField({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (value: string) => void }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] text-text-2">{label}</label>
      <div className="relative">
        <Search aria-hidden size={19} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-2" />
        <input id={id} type="search" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="field pl-11" />
      </div>
    </div>
  )
}

export function SelectField({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] text-text-2">{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="field">
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </div>
  )
}

export function FilterButtons({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-1 gap-y-1">
      {['', ...options].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={clsx('min-h-11 rounded-base px-3.5 font-medium transition-colors duration-200', value === option ? 'bg-text text-bg' : 'text-text-2 hover:bg-bg-2 hover:text-text')}
        >
          {option || 'All'}
        </button>
      ))}
    </div>
  )
}

export function EmptyResults({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <div className="border-y border-line py-16">
      <p className="max-w-[32ch] font-display text-title font-medium leading-tight">{children}</p>
      <button type="button" onClick={onClear} className="mt-5 min-h-12 rounded-base bg-accent px-5 font-medium text-on-accent hover:bg-accent-2">Clear filters</button>
    </div>
  )
}

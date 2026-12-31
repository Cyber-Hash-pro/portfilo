'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import clsx from 'clsx'
import { Search, X } from 'lucide-react'
import { searchEntries, type SearchEntry } from '@/lib/search'

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [entries, setEntries] = useState<SearchEntry[]>([])
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
    const controller = new AbortController()
    fetch('/search-index.json', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then(setEntries)
      .catch(() => !controller.signal.aborted && setFailed(true))
    return () => controller.abort()
  }, [])

  const results = useMemo(() => {
    const found = searchEntries(entries, query)
    const order = [...new Set(found.map((entry) => entry.type))]
    return order.flatMap((type) => found.filter((entry) => entry.type === type))
  }, [entries, query])

  const open = (entry: SearchEntry) => {
    onClose()
    const target = new URL(entry.href, window.location.href)
    // The archives read filters from the URL on load, so a new filter on the same page needs a full visit.
    if (target.search && target.pathname === window.location.pathname) window.location.assign(target)
    else router.push(entry.href)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!results.length) return
      const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setActive(next)
      document.getElementById(`result-${next}`)?.scrollIntoView({ block: 'nearest' })
    }
    if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      open(results[active])
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      aria-label="Search the site"
      className="palette mx-auto mt-[10dvh] w-[min(40rem,calc(100vw-2rem))] rounded-lg border border-line-strong bg-surface text-text shadow-(--shadow) backdrop:bg-black/60"
    >
      <div className="flex items-center gap-3 border-b border-line pl-4 pr-1.5">
        <Search aria-hidden size={20} className="shrink-0 text-text-2" />
        <input
          ref={input}
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded
          aria-controls="search-results"
          aria-activedescendant={results[active] ? `result-${active}` : undefined}
          aria-label="Search projects, articles, skills and pages"
          placeholder="Search projects, articles, skills"
          autoComplete="off"
          spellCheck={false}
          className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-text-3"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActive(0)
              input.current?.focus()
            }}
            className="min-h-11 px-3 text-[0.9375rem] text-text-2 hover:text-text"
          >
            Clear
          </button>
        )}
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close search" className="inline-flex size-11 items-center justify-center text-text-2 hover:text-text">
          <X aria-hidden size={20} />
        </button>
      </div>

      <div className="max-h-[min(26rem,60dvh)] overflow-y-auto p-2">
        <ul id="search-results" role="listbox" aria-label="Search results">
          {results.map((entry, index) => (
            <li key={`${entry.type}-${entry.title}`} role="presentation">
              {entry.type !== results[index - 1]?.type && (
                <p role="presentation" className="px-3 pb-1 pt-3 text-sm text-text-2">{entry.type === 'Experience' ? 'Experience' : `${entry.type}s`}</p>
              )}
              <div
                id={`result-${index}`}
                role="option"
                aria-selected={index === active}
                onClick={() => open(entry)}
                onPointerMove={() => setActive(index)}
                className={clsx('cursor-pointer rounded-base px-3 py-2.5', index === active && 'bg-accent text-on-accent')}
              >
                <p className="font-medium leading-snug">{entry.title}</p>
                <p className={clsx('truncate text-[0.9375rem] leading-snug', index === active ? 'text-on-accent' : 'text-text-2')}>{entry.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p role="status" className={clsx('px-3 text-text-2', (failed || (query && !results.length)) && 'py-6')}>
          {failed ? 'Search could not load. The navigation links still work.' : query && entries.length > 0 && !results.length ? `Nothing matches “${query}”. Try a technology, such as Redis.` : ''}
        </p>
      </div>
    </dialog>
  )
}

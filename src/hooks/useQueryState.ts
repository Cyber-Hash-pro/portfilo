'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'

const CHANGE = 'querychange'

function subscribe(notify: () => void) {
  window.addEventListener('popstate', notify)
  window.addEventListener(CHANGE, notify)
  return () => {
    window.removeEventListener('popstate', notify)
    window.removeEventListener(CHANGE, notify)
  }
}

/** Reads filters from the URL without opting static pages out of prerendering. */
export function useQueryState() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => '',
  )
  const query = useMemo(() => new URLSearchParams(search), [search])

  const update = useCallback((changes: Record<string, string>, options: { path: string; replace?: boolean }) => {
    const next = new URLSearchParams(window.location.search)
    next.delete('page')
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    const suffix = next.toString()
    const url = suffix ? `${options.path}?${suffix}` : options.path
    window.history[options.replace ? 'replaceState' : 'pushState'](null, '', url)
    window.dispatchEvent(new Event(CHANGE))
  }, [])

  return { query, update }
}

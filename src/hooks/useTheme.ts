'use client'

import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

/** Runs before first paint so the saved or system theme never flashes. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}')}catch(e){}
if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
document.documentElement.dataset.theme=t})()`

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
    () => 'dark',
  )
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
    }
    const transition = (document as Document & { startViewTransition?: (callback: () => void) => unknown }).startViewTransition
    if (transition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) transition.call(document, apply)
    else apply()
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked. The choice still applies to this visit.
    }
  }
  return { theme, toggle }
}

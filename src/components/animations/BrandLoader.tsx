'use client'

import { useEffect, useState } from 'react'

export function BrandLoader() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    try {
      if (sessionStorage.getItem('np-brand-loader-seen')) return
      sessionStorage.setItem('np-brand-loader-seen', '1')
    } catch {
      // The loader remains optional when storage is unavailable.
    }
    const frame = window.requestAnimationFrame(() => setVisible(true))
    const timer = window.setTimeout(() => setVisible(false), 850)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="brand-loader" role="presentation" aria-hidden="true">
      <svg viewBox="0 0 96 96" className="brand-loader-mark">
        <rect x="20" y="18" width="56" height="12" rx="3" />
        <rect x="20" y="42" width="56" height="12" rx="3" />
        <rect x="20" y="66" width="56" height="12" rx="3" />
        <path d="M48 30v12M48 54v12" />
      </svg>
    </div>
  )
}

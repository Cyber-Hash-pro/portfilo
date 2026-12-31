'use client'

import { useEffect, useRef } from 'react'

export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const article = document.getElementById(target)
      if (!article || !bar.current) return
      const { top, height } = article.getBoundingClientRect()
      const distance = Math.max(1, height - window.innerHeight)
      bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, -top / distance))})`
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [target])

  return <div ref={bar} aria-hidden className="fixed inset-x-0 top-[var(--header)] z-50 h-0.5 origin-left scale-x-0 bg-accent" />
}

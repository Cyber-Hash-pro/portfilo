'use client'

import { useEffect } from 'react'

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let lenis: import('lenis').default | undefined
    let frame = 0

    void import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({
        lerp: 0.085,
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.92,
      })

      const onScroll = () => {
        void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.update())
      }
      lenis.on('scroll', onScroll)

      const raf = (time: number) => {
        lenis?.raf(time)
        frame = requestAnimationFrame(raf)
      }
      frame = requestAnimationFrame(raf)
    })

    return () => {
      lenis?.destroy()
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}

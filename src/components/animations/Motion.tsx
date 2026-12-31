'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Site-wide scroll motion, driven by data attributes in server-rendered markup:
 *   data-reveal    rises into place
 *   data-stagger   children rise in sequence
 *   data-mask      image unmasks
 *   data-draw      line grows with scroll (y by default, "x" for horizontal)
 *   data-parallax  image drifts inside its frame
 *
 * Movement only: content stays visible even if a trigger never fires.
 */
export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    let cancelled = false
    let revert: (() => void) | undefined

    const start = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)

      const mm = gsap.matchMedia()
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' }, (context) => {
        if (!context.conditions?.motion) return
        const below = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector).filter((el) => el.getBoundingClientRect().top > window.innerHeight)

        for (const el of below('[data-reveal]')) {
          gsap.from(el, { y: 36, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
        }
        for (const el of below('[data-stagger]')) {
          gsap.from(el.children, { y: 28, duration: 0.65, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        }
        for (const el of below('[data-mask]')) {
          gsap.from(el, { clipPath: 'inset(12% 6% 12% 6%)', duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        }
        for (const el of gsap.utils.toArray<HTMLElement>('[data-draw]')) {
          const axis = el.dataset.draw === 'x' ? 'scaleX' : 'scaleY'
          gsap.fromTo(el, { [axis]: 0 }, { [axis]: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 75%', end: 'bottom 60%', scrub: 0.4 } })
        }
        if (context.conditions.desktop) {
          for (const el of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
            gsap.fromTo(el, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } })
          }
        }
      })
      revert = () => mm.revert()
    }

    const timer = setTimeout(start, 200)
    return () => {
      cancelled = true
      clearTimeout(timer)
      revert?.()
    }
  }, [pathname])

  return null
}

'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { RotateCcw } from 'lucide-react'
import { requestFlow } from '@content/profile/capabilities'
import { useReducedMotion } from '@/hooks/useMediaQuery'

const STEP_MS = 1100

export function RequestFlow() {
  const reduced = useReducedMotion()
  const last = requestFlow.length - 1
  const [step, setStep] = useState<number>(last)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step >= last) setPlaying(false)
      else setStep(step + 1)
    }, STEP_MS)
    return () => clearTimeout(timer)
  }, [playing, step, last])

  const replay = () => {
    if (reduced) return setStep((step + 1) % requestFlow.length)
    setStep(0)
    setPlaying(true)
  }

  return (
    <figure className="rounded-base border border-line bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-display text-heading font-semibold tracking-tight">What happens after someone presses a button</figcaption>
        <button type="button" onClick={replay} className="inline-flex min-h-11 items-center gap-2 rounded-base border border-line-strong px-4 font-medium transition-colors duration-200 hover:border-text">
          <RotateCcw aria-hidden size={17} className="text-accent" />
          {reduced ? 'Next step' : 'Replay flow'}
        </button>
      </div>
      <ol className="mt-7 grid gap-x-5 md:grid-cols-5">
        {requestFlow.map(({ id, label, body }, index) => {
          const reached = index <= step
          return (
            <li key={id} className="relative pb-6 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
              <span aria-hidden className={clsx('absolute bg-line-strong max-md:bottom-0 max-md:left-[7px] max-md:top-3 max-md:w-0.5 md:left-0 md:top-[7px] md:h-0.5 md:w-[calc(100%+1.25rem)]', index === last && 'hidden')}>
                <span className={clsx('block size-full origin-top bg-accent transition-transform ease-in-out md:origin-left', index < step ? 'scale-100' : 'max-md:scale-y-0 md:scale-x-0')} style={{ transitionDuration: `${playing ? STEP_MS - 200 : 0}ms` }} />
              </span>
              <span aria-hidden className={clsx('absolute left-0 top-1.5 size-4 rounded-full border-2 transition-colors duration-300 md:top-0', reached ? 'border-accent bg-accent' : 'border-line-strong bg-surface')} />
              <p className={clsx('font-semibold transition-colors duration-300', index === step && playing && 'text-accent')}>{label}</p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-text-2">{body}</p>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}

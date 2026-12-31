'use client'

import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const label = { idle: 'Copy email', copied: 'Copied', failed: 'Select the address to copy it' }[state]

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-12 items-center gap-2.5 rounded-base border border-line-strong px-5 font-medium transition duration-200 hover:border-text hover:bg-bg-2 active:translate-y-px"
    >
      {state === 'copied' ? <Check aria-hidden size={18} className="text-accent" /> : <Copy aria-hidden size={18} />}
      <span aria-live="polite">{label}</span>
    </button>
  )
}

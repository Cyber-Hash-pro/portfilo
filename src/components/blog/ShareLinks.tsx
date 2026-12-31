'use client'

import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { LinkedInIcon } from '@/components/ui/Icons'

const button = 'inline-flex min-h-11 items-center gap-2 rounded-base border border-line-strong px-4 font-medium transition-colors duration-200 hover:border-text hover:bg-bg-2'

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Share this article">
      <button type="button" onClick={copy} className={button}>
        {copied ? <Check aria-hidden size={18} className="text-accent" /> : <Link2 aria-hidden size={18} />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={button}><LinkedInIcon size={18} />Share on LinkedIn</a>
      <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className={button}>Share on X</a>
    </div>
  )
}

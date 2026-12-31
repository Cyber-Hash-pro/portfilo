'use client'

import { useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

const names: Record<string, string> = { ts: 'TypeScript', tsx: 'TypeScript', js: 'JavaScript', sql: 'SQL', css: 'CSS', http: 'HTTP', bash: 'Shell', yaml: 'YAML' }

export function CodeBlock({ children, className = '', ...props }: React.ComponentProps<'pre'>) {
  const pre = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const languageClass = (children as React.ReactElement<{ className?: string }> | undefined)?.props?.className ?? ''
  const language = /language-(\w+)/.exec(languageClass)?.[1] ?? ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pre.current?.innerText ?? '')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-base border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line pl-5 pr-1 text-sm text-text-2">
        <span>{names[language] ?? 'Code'}</span>
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 px-3 hover:text-text">
          {copied ? <Check aria-hidden size={16} className="text-accent" /> : <Copy aria-hidden size={16} />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy code'}</span>
        </button>
      </div>
      <pre {...props} ref={pre} tabIndex={0} aria-label={`${names[language] ?? 'Code'} example`} className={className}>{children}</pre>
    </div>
  )
}

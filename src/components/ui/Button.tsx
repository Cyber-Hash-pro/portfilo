'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import clsx from 'clsx'

const base =
  'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-base px-5 font-medium transition duration-200 ease-out active:translate-y-px'

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-2',
  secondary: 'border border-line-strong text-text hover:border-text hover:bg-bg-2',
}

interface ButtonLinkProps {
  href: string
  variant?: keyof typeof variants
  arrow?: boolean
  external?: boolean
  download?: boolean
  className?: string
  children: React.ReactNode
}

export function ButtonLink({ href, variant = 'primary', arrow, external, download, className, children }: ButtonLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const onPointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-4, Math.min(4, (event.clientX - rect.left - rect.width / 2) * 0.12))
    const y = Math.max(-4, Math.min(4, (event.clientY - rect.top - rect.height / 2) * 0.12))
    event.currentTarget.style.transform = `translate(${x}px, ${y}px)`
  }
  const onPointerLeave = (event: React.PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.transform = ''
  }

  const classes = clsx(base, variants[variant], className)
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden size={18} className="transition-transform duration-200 group-hover:translate-x-1" />}
    </>
  )
  if (external || download || !href.startsWith('/')) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        download={download || undefined}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} ref={ref}>
      {content}
    </Link>
  )
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={clsx('group inline-flex min-h-11 items-center gap-2 font-medium text-text hover:text-accent', className)}>
      <span className="link-line pb-0.5">{children}</span>
      <ArrowRight aria-hidden size={17} className="shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  )
}

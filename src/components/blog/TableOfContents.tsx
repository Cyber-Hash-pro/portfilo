'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'
import type { Heading } from '@/lib/mdx'

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const elements = headings.flatMap(({ id }) => document.getElementById(id) ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [headings])

  const list = (
    <ol>
      {headings.map(({ id, text, level }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            className={clsx('block py-2 leading-snug transition-colors duration-200 lg:py-1.5 lg:text-[0.9375rem]', level === 3 && 'pl-4', active === id ? 'text-accent' : 'text-text-2 hover:text-text')}
          >
            {text}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <nav aria-label="Table of contents">
      <details className="rounded-base border border-line bg-surface px-4 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer items-center font-medium">In this article</summary>
        <div className="pb-3">{list}</div>
      </details>
      <div className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block">
        <p className="mb-2 font-display text-lg font-semibold">In this article</p>
        {list}
      </div>
    </nav>
  )
}

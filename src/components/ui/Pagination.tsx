import Link from 'next/link'
import clsx from 'clsx'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { pageWindow } from '@/lib/pagination'

interface PaginationProps {
  page: number
  pageCount: number
  hrefFor: (page: number) => string
  label: string
}

const item = 'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-base border px-3 transition-colors duration-200'
const idle = 'border-line text-text hover:border-text'

export function Pagination({ page, pageCount, hrefFor, label }: PaginationProps) {
  if (pageCount <= 1) return null

  const step = (target: number, text: string, icon: React.ReactNode, rel: 'prev' | 'next') => {
    const content = rel === 'prev' ? <>{icon}<span className="max-sm:sr-only">{text}</span></> : <><span className="max-sm:sr-only">{text}</span>{icon}</>
    if (target < 1 || target > pageCount) {
      return <span aria-disabled="true" className={clsx(item, 'border-line text-text-3 opacity-60')}>{content}</span>
    }
    return <Link href={hrefFor(target)} rel={rel} aria-label={`${text} page`} className={clsx(item, idle)}>{content}</Link>
  }

  return (
    <nav aria-label={label} className="mt-14 border-t border-line pt-6">
      <ul className="flex flex-wrap items-center gap-2">
        <li>{step(page - 1, 'Previous', <ArrowLeft aria-hidden size={17} />, 'prev')}</li>
        {pageWindow(page, pageCount).map((entry, index) => (
          <li key={entry === 'gap' ? `gap-${index}` : entry}>
            {entry === 'gap' ? (
              <span className="px-2 text-text-3">…</span>
            ) : (
              <Link
                href={hrefFor(entry)}
                aria-label={`Page ${entry}`}
                aria-current={entry === page ? 'page' : undefined}
                className={clsx(item, entry === page ? 'border-accent bg-accent font-semibold text-on-accent' : idle)}
              >
                {entry}
              </Link>
            )}
          </li>
        ))}
        <li>{step(page + 1, 'Next', <ArrowRight aria-hidden size={17} />, 'next')}</li>
      </ul>
    </nav>
  )
}

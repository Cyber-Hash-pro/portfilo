import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { breadcrumbData } from '@/lib/structured-data'

export interface Crumb {
  label: string
  href: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ label: 'Home', href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-text-2">
      <JsonLd data={breadcrumbData(trail)} />
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map((item, index) => {
          const last = index === trail.length - 1
          return (
            <li key={item.href} className="flex min-w-0 items-center gap-2">
              {index > 0 && <span aria-hidden>/</span>}
              {last ? (
                <span aria-current="page" className="text-text">{item.label}</span>
              ) : (
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-accent">{item.label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

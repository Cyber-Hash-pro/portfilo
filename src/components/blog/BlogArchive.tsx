'use client'

import { EmptyResults, FilterButtons, SearchField } from '@/components/ui/ArchiveControls'
import { Pagination } from '@/components/ui/Pagination'
import { useQueryState } from '@/hooks/useQueryState'
import type { ArticleCardData } from '@/lib/blog'
import { filterArticles } from '@/lib/filters'
import { pageHref, paginate } from '@/lib/pagination'
import { ArticleCard } from './ArticleCard'

interface BlogArchiveProps {
  articles: ArticleCardData[]
  categories: string[]
  page: number
  perPage: number
}

const PATH = '/blog/'

export function BlogArchive({ articles, categories, page, perPage }: BlogArchiveProps) {
  const { query, update } = useQueryState()
  const q = query.get('q') ?? ''
  const category = query.get('category') ?? ''
  const filtering = Boolean(q || category)
  const matches = filtering ? filterArticles(articles, { q, category }) : articles
  const current = paginate(matches, filtering ? Number(query.get('page')) : page, perPage)
  const clear = () => update({ q: '', category: '' }, { path: PATH })
  const showLead = !filtering && current.page === 1
  const [lead, ...rest] = current.items

  const hrefFor = (target: number) => {
    if (!filtering) return pageHref('/blog', target)
    const next = new URLSearchParams(query)
    if (target > 1) next.set('page', String(target))
    else next.delete('page')
    return `${PATH}?${next}`
  }

  return (
    <section aria-label="Article archive" className="shell pb-section">
      <div className="grid gap-4 border-t border-line pt-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-xl"><SearchField label="Search articles" placeholder="Try “retries” or “React”" value={q} onChange={(value) => update({ q: value }, { path: PATH, replace: true })} /></div>
        <FilterButtons label="Topic" value={category} options={categories} onChange={(value) => update({ category: value }, { path: PATH })} />
      </div>
      <div className="mb-8 mt-5 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
        <p role="status" className="text-text-2">{current.total === 0 ? 'No articles found' : `Showing ${current.from}–${current.to} of ${current.total} articles`}</p>
        {filtering && <button type="button" onClick={clear} className="min-h-11 font-medium text-accent"><span className="link-line pb-0.5">Clear filters</span></button>}
      </div>

      {current.total === 0 && <EmptyResults onClear={clear}>No article matches that search.</EmptyResults>}
      {showLead && lead && <div className="mb-16"><ArticleCard article={lead} variant="lead" /></div>}
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        {(showLead ? rest : current.items).map((article, index) => (
          <div key={article.slug} className={showLead && index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}><ArticleCard article={article} /></div>
        ))}
      </div>
      <Pagination page={current.page} pageCount={current.pageCount} hrefFor={hrefFor} label="Article pages" />
    </section>
  )
}

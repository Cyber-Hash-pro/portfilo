import Link from 'next/link'
import clsx from 'clsx'
import { Artwork } from '@/components/ui/Artwork'
import type { ArticleCardData } from '@/lib/blog'
import { formatDate } from '@/lib/site'

interface ArticleCardProps {
  article: ArticleCardData
  variant?: 'grid' | 'lead' | 'row'
  headingLevel?: 'h2' | 'h3'
}

export function ArticleCard({ article, variant = 'grid', headingLevel: Heading = 'h2' }: ArticleCardProps) {
  const lead = variant === 'lead'
  const row = variant === 'row'
  return (
    <article className={clsx('group relative', lead && 'grid items-center gap-x-8 gap-y-6 lg:grid-cols-12', row && 'grid grid-cols-[6.5rem_1fr] items-start gap-5 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]')}>
      <div className={clsx('overflow-hidden rounded-base bg-bg-2 aspect-[3/2]', lead && 'lg:col-span-7')}>
        <Artwork
          src={article.coverImage}
          alt={article.coverAlt}
          width={1536}
          height={1024}
          priority={lead}
          sizes={lead ? '(min-width: 1024px) 760px, 92vw' : row ? '180px' : '(min-width: 1024px) 420px, (min-width: 640px) 45vw, 92vw'}
          className="transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className={clsx(lead && 'lg:col-span-5', !lead && !row && 'mt-5')}>
        <p className="text-[0.9375rem] text-text-2">{article.category}, {article.readingMinutes} min read</p>
        <Heading className={clsx('mt-2 transition-colors duration-200 group-hover:text-accent', lead ? 'text-title' : 'text-heading')}>
          <Link href={`/blog/${article.slug}/`} className="after:absolute after:inset-0">{article.title}</Link>
        </Heading>
        <p className={clsx('mt-3 text-text-2', row && 'max-sm:hidden')}>{article.description}</p>
        {!row && <p className="mt-3 text-[0.9375rem] text-text-2"><time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></p>}
      </div>
    </article>
  )
}

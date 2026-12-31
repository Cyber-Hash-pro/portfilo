import { ArticleCard } from '@/components/blog/ArticleCard'
import { ArrowLink } from '@/components/ui/Button'
import { toArticleCard } from '@/lib/blog'
import type { Article } from '@/types/content'

export function LatestArticles({ articles }: { articles: Article[] }) {
  const [lead, ...rest] = articles
  if (!lead) return null
  return (
    <section aria-labelledby="articles-title" className="shell py-section">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id="articles-title" data-reveal className="max-w-[16ch] text-section">Notes on building software</h2>
        <ArrowLink href="/blog/">Read all articles</ArrowLink>
      </div>
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:mt-14 lg:grid-cols-2">
        <ArticleCard article={toArticleCard(lead)} headingLevel="h3" />
        <div>{rest.map((article) => <ArticleCard key={article.slug} article={toArticleCard(article)} variant="row" headingLevel="h3" />)}</div>
      </div>
    </section>
  )
}

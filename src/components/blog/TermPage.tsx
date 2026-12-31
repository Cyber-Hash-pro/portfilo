import { PageHeader } from '@/components/ui/PageHeader'
import { ArrowLink } from '@/components/ui/Button'
import { toArticleCard } from '@/lib/blog'
import type { Article } from '@/types/content'
import { ArticleCard } from './ArticleCard'

export function TermPage({ name, path, articles }: { name: string; path: string; articles: Article[] }) {
  return (
    <>
      <PageHeader title={name} intro={`${articles.length} ${articles.length === 1 ? 'article' : 'articles'} on this topic.`} crumbs={[{ label: 'Blog', href: '/blog/' }, { label: name, href: path }]} />
      <div className="shell pb-section">
        <div className="grid gap-x-8 gap-y-14 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <ArticleCard key={article.slug} article={toArticleCard(article)} />)}
        </div>
        <ArrowLink href="/blog/" className="mt-12">See all articles</ArrowLink>
      </div>
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { profile } from '@content/profile/profile'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { ReadingProgress } from '@/components/blog/ReadingProgress'
import { ShareLinks } from '@/components/blog/ShareLinks'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { JsonLd } from '@/components/seo/JsonLd'
import { Artwork } from '@/components/ui/Artwork'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { getAdjacentArticles, getArticle, getArticles, getRelatedArticles, toArticleCard } from '@/lib/blog'
import { getHeadings, renderMdx } from '@/lib/mdx'
import { pageMetadata } from '@/lib/metadata'
import { absoluteUrl, formatDate } from '@/lib/site'
import { slugify } from '@/lib/slug'
import { articleData } from '@/lib/structured-data'
import type { Article } from '@/types/content'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }))

async function load(params: Props['params']): Promise<Article> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) throw new Error(`Unknown article: ${slug}`)
  return article
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await load(params)
  return pageMetadata({
    title: `${article.title} | ${profile.name}`,
    description: article.description,
    path: `/blog/${article.slug}/`,
    image: `blog-${article.slug}`,
    article,
  })
}

export default async function ArticlePage({ params }: Props) {
  const article = await load(params)
  const content = await renderMdx(article.body)
  const { newer, older } = getAdjacentArticles(article.slug)
  const url = absoluteUrl(`/blog/${article.slug}/`)

  return (
    <>
      <JsonLd data={articleData(article)} />
      <ReadingProgress target="article-body" />
      <article>
        <header className="shell pt-6 lg:pt-10">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog/' }, { label: article.title, href: `/blog/${article.slug}/` }]} />
          <h1 className="enter mt-6 max-w-[22ch] text-section lg:mt-10">{article.title}</h1>
          <p className="mt-5 max-w-[44rem] text-lead leading-relaxed text-text-2">{article.description}</p>
          <p className="mt-5 flex flex-wrap gap-x-5 text-text-2">
            <span>By <Link href="/about/" className="text-text hover:text-accent">{article.author}</Link></span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            {article.updatedAt && <span>Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>}
            <span>{article.readingMinutes} min read</span>
            <Link href={`/blog/category/${slugify(article.category)}/`} className="text-accent"><span className="link-line pb-0.5">{article.category}</span></Link>
          </p>
          <div className="mt-9 aspect-[3/2] overflow-hidden rounded-base bg-bg-2">
            <Artwork src={article.coverImage} alt={article.coverAlt} width={1536} height={1024} priority sizes="(min-width: 1440px) 1320px, 92vw" />
          </div>
        </header>
        <div className="shell grid gap-x-8 gap-y-8 py-10 lg:grid-cols-12 lg:py-16">
          <div className="lg:order-2 lg:col-span-4 lg:col-start-9 lg:pl-8"><TableOfContents headings={getHeadings(article.body).filter(({ level }) => level === 2)} /></div>
          <div className="min-w-0 lg:col-span-8">
            <div id="article-body" className="prose max-w-[46rem]">{content}</div>
            <footer className="mt-12 max-w-[46rem] border-t border-line pt-7">
              <ul className="mb-5 flex flex-wrap gap-x-5" aria-label="Tags">
                {article.tags.map((tag) => <li key={tag}><Link href={`/blog/tag/${slugify(tag)}/`} className="inline-flex min-h-11 items-center text-text-2 hover:text-accent"><span className="link-line pb-0.5">{tag}</span></Link></li>)}
              </ul>
              <ShareLinks url={url} title={article.title} />
              <nav aria-label="Article navigation" className="mt-10 grid gap-5 sm:grid-cols-2">
                {newer ? <Link href={`/blog/${newer.slug}/`} rel="prev" className="group"><span className="flex items-center gap-2 text-text-2"><ArrowLeft aria-hidden size={17} />Previous</span><span className="mt-1 block font-display text-lg font-medium leading-snug group-hover:text-accent">{newer.title}</span></Link> : <span />}
                {older && <Link href={`/blog/${older.slug}/`} rel="next" className="group sm:text-right"><span className="flex items-center gap-2 text-text-2 sm:justify-end">Next<ArrowRight aria-hidden size={17} /></span><span className="mt-1 block font-display text-lg font-medium leading-snug group-hover:text-accent">{older.title}</span></Link>}
              </nav>
            </footer>
          </div>
        </div>
      </article>
      <section aria-labelledby="related-title" className="border-t border-line bg-bg-2 py-section">
        <div className="shell">
          <h2 id="related-title" className="text-section">Read next</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {getRelatedArticles(article).map((other) => <ArticleCard key={other.slug} article={toArticleCard(other)} headingLevel="h3" />)}
          </div>
        </div>
      </section>
    </>
  )
}

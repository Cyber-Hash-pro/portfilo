import Link from 'next/link'
import { PageHeader } from '@/components/ui/PageHeader'
import { ARTICLES_PER_PAGE, getArticles, getCategories, getTags, toArticleCard } from '@/lib/blog'
import { BlogArchive } from './BlogArchive'

export function BlogPage({ page }: { page: number }) {
  const crumbs = [{ label: 'Blog', href: '/blog/' }, ...(page > 1 ? [{ label: `Page ${page}`, href: `/blog/page/${page}/` }] : [])]
  return (
    <>
      <PageHeader title="Notes on building software" intro="Practical guides to backend reliability, AI engineering and frontend performance." crumbs={crumbs} />
      <BlogArchive articles={getArticles().map(toArticleCard)} categories={getCategories().map(({ name }) => name)} page={page} perPage={ARTICLES_PER_PAGE} />
      <nav aria-label="Browse the blog" className="border-t border-line bg-bg-2 py-12">
        <div className="shell grid gap-8 md:grid-cols-12">
          {[
            { title: 'Categories', terms: getCategories(), base: 'category', span: 'md:col-span-4' },
            { title: 'Tags', terms: getTags(), base: 'tag', span: 'md:col-span-8' },
          ].map(({ title, terms, base, span }) => (
            <div key={title} className={span}>
              <h2 className="text-heading">{title}</h2>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {terms.map((term) => (
                  <li key={term.slug}>
                    <Link href={`/blog/${base}/${term.slug}/`} className="inline-flex min-h-11 items-center text-text-2 hover:text-accent"><span className="link-line pb-0.5">{term.name}</span></Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </>
  )
}

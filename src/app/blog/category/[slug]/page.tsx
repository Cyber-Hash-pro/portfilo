import type { Metadata } from 'next'
import { TermPage } from '@/components/blog/TermPage'
import { getArticlesByCategory, getCategories } from '@/lib/blog'
import { pageMetadata } from '@/lib/metadata'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => getCategories().map(({ slug }) => ({ slug }))

const nameOf = (slug: string) => getCategories().find((term) => term.slug === slug)?.name ?? slug

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const name = nameOf(slug)
  return pageMetadata({
    title: `${name} Articles | Nilesh Patil`,
    description: `Articles by Nilesh Patil in the ${name} category, with practical explanations, working code, trade-offs and references.`,
    path: `/blog/category/${slug}/`,
    image: 'blog',
  })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  return <TermPage name={nameOf(slug)} path={`/blog/category/${slug}/`} articles={getArticlesByCategory(slug)} />
}

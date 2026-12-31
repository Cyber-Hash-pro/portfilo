import type { Metadata } from 'next'
import { TermPage } from '@/components/blog/TermPage'
import { getArticlesByTag, getTags } from '@/lib/blog'
import { pageMetadata } from '@/lib/metadata'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => getTags().map(({ slug }) => ({ slug }))

const nameOf = (slug: string) => getTags().find((term) => term.slug === slug)?.name ?? slug

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const name = nameOf(slug)
  return pageMetadata({
    title: `${name} Articles | Nilesh Patil`,
    description: `Articles by Nilesh Patil tagged ${name}, with practical explanations, working code examples and references to documentation.`,
    path: `/blog/tag/${slug}/`,
    image: 'blog',
  })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  return <TermPage name={nameOf(slug)} path={`/blog/tag/${slug}/`} articles={getArticlesByTag(slug)} />
}

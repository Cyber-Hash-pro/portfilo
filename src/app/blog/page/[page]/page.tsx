import type { Metadata } from 'next'
import { BlogPage } from '@/components/blog/BlogPage'
import { ARTICLES_PER_PAGE, getArticles } from '@/lib/blog'
import { pageMetadata } from '@/lib/metadata'
import { extraPages } from '@/lib/pagination'

interface Props {
  params: Promise<{ page: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => extraPages(getArticles().length, ARTICLES_PER_PAGE).map((page) => ({ page: String(page) }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params
  return pageMetadata({
    title: `Engineering Blog, Page ${page} | Nilesh Patil`,
    description: `Page ${page} of articles by Nilesh Patil on backend systems, AI engineering, system design and frontend performance.`,
    path: `/blog/page/${page}/`,
    image: 'blog',
  })
}

export default async function Page({ params }: Props) {
  return <BlogPage page={Number((await params).page)} />
}

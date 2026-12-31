import { BlogPage } from '@/components/blog/BlogPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { getArticles } from '@/lib/blog'
import { pageMetadata } from '@/lib/metadata'
import { blogData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'Engineering Blog | Nilesh Patil',
  description: 'Practical articles on Node.js, message queues, LLM agents, access control, React performance and accessible animation, with working code examples.',
  path: '/blog/',
  image: 'blog',
})

export default function Page() {
  return (
    <>
      <JsonLd data={blogData(getArticles())} />
      <BlogPage page={1} />
    </>
  )
}

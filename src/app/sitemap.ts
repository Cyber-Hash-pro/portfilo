import type { MetadataRoute } from 'next'
import { ARTICLES_PER_PAGE, getArticles, getCategories, getTags } from '@/lib/blog'
import { extraPages } from '@/lib/pagination'
import { getProjects } from '@/lib/projects'
import { absoluteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles()
  const projects = getProjects()
  const paths = [
    '/',
    '/about/',
    '/experience/',
    ...projects.filter(({ projectType }) => projectType !== 'company').map(({ slug }) => `/projects/${slug}/`),
    '/blog/',
    ...extraPages(articles.length, ARTICLES_PER_PAGE).map((page) => `/blog/page/${page}/`),
    ...getCategories().map(({ slug }) => `/blog/category/${slug}/`),
    ...getTags().map(({ slug }) => `/blog/tag/${slug}/`),
    '/contact/',
    '/resume/',
  ]
  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}/`),
      lastModified: article.updatedAt ?? article.publishedAt,
    })),
  ]
}

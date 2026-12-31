import { readCollection } from './content'
import { slugify } from './slug'
import { articleSchema, type Article } from '@/types/content'

export const ARTICLES_PER_PAGE = 6

export type ArticleCardData = Pick<
  Article,
  'title' | 'slug' | 'description' | 'publishedAt' | 'category' | 'tags' | 'coverImage' | 'coverAlt' | 'readingMinutes' | 'featured'
>

let cache: Article[] | undefined

export function readingMinutes(markdown: string): number {
  const words = markdown.replace(/```[\s\S]*?```/g, (code) => code.slice(0, code.length / 2)).split(/\s+/).filter(Boolean)
  return Math.max(1, Math.round(words.length / 220))
}

export function getArticles(): Article[] {
  if (process.env.NODE_ENV === 'production' && cache) return cache
  const articles = readCollection('blog', articleSchema)
    .map(({ data, body }) => ({ ...data, body, readingMinutes: readingMinutes(body) }))
    .filter((article) => !article.draft)
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        Number(b.featured) - Number(a.featured) ||
        a.title.localeCompare(b.title),
    )
  if (process.env.NODE_ENV === 'production') cache = articles
  return articles
}

export const getArticle = (slug: string) => getArticles().find((article) => article.slug === slug)

export function toArticleCard(article: Article): ArticleCardData {
  const { title, slug, description, publishedAt, category, tags, coverImage, coverAlt, readingMinutes: minutes, featured } = article
  return { title, slug, description, publishedAt, category, tags, coverImage, coverAlt, readingMinutes: minutes, featured }
}

export interface Term {
  name: string
  slug: string
  count: number
}

function collectTerms(select: (article: Article) => string[]): Term[] {
  const terms = new Map<string, Term>()
  for (const name of getArticles().flatMap(select)) {
    const slug = slugify(name)
    const term = terms.get(slug) ?? { name, slug, count: 0 }
    terms.set(slug, { ...term, count: term.count + 1 })
  }
  return [...terms.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

export const getCategories = () => collectTerms((article) => [article.category])
export const getTags = () => collectTerms((article) => article.tags)

export const getArticlesByCategory = (slug: string) =>
  getArticles().filter((article) => slugify(article.category) === slug)
export const getArticlesByTag = (slug: string) =>
  getArticles().filter((article) => article.tags.some((tag) => slugify(tag) === slug))

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const score = (other: Article) =>
    other.tags.filter((tag) => article.tags.includes(tag)).length + (other.category === article.category ? 2 : 0)
  return getArticles()
    .filter((other) => other.slug !== article.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

export function getAdjacentArticles(slug: string) {
  const articles = getArticles()
  const index = articles.findIndex((article) => article.slug === slug)
  return { newer: articles[index - 1], older: articles[index + 1] }
}

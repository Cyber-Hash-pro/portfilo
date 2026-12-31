import type { ArticleCardData } from './blog'
import type { ProjectCardData } from './projects'

export const projectSorts = [
  { value: '', label: 'Recommended' },
  { value: 'title', label: 'Name, A to Z' },
  { value: 'featured', label: 'Featured first' },
]

const matchesText = (text: string, query: string) => {
  const haystack = text.toLowerCase()
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word))
}

export function filterProjects(projects: ProjectCardData[], { q = '', category = '', tech = '', sort = '', type = '' }: Partial<Record<'q' | 'category' | 'tech' | 'sort' | 'type', string>>) {
  const found = projects.filter(
    (project) =>
      (!type || project.projectType === type) &&
      (!category || project.categories.includes(category)) &&
      (!tech || project.technologies.includes(tech)) &&
      matchesText([project.title, project.tagline, project.summary, ...project.categories, ...project.technologies].join(' '), q),
  )
  if (sort === 'title') return found.sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 'featured') return found.sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order)
  return found
}

export const filterArticles = (articles: ArticleCardData[], { q = '', category = '' }: { q?: string; category?: string }) =>
  articles.filter(
    (article) =>
      (!category || article.category === category) &&
      matchesText([article.title, article.description, article.category, ...article.tags].join(' '), q),
  )

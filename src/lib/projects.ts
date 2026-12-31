import { readCollection } from './content'
import { projectSchema, type Project } from '@/types/content'

export type ProjectCardData = Pick<
  Project,
  'title' | 'slug' | 'order' | 'tagline' | 'summary' | 'categories' | 'technologies' | 'cover' | 'coverAlt' | 'featured' | 'period' | 'startedAt' | 'accent' | 'projectType' | 'sourceUrl' | 'liveUrl'
>

let cache: Project[] | undefined

export function getProjects(): Project[] {
  if (process.env.NODE_ENV === 'production' && cache) return cache
  const projects = readCollection('projects', projectSchema)
    .map(({ data, body }) => ({ ...data, body }))
    .filter((project) => !project.draft)
    .sort((a, b) => a.order - b.order)
  if (process.env.NODE_ENV === 'production') cache = projects
  return projects
}

export const getFeaturedProjects = () => getProjects().filter((project) => project.featured)

export const getProject = (slug: string) => getProjects().find((project) => project.slug === slug)

export function toProjectCard(project: Project): ProjectCardData {
  const { title, slug, order, tagline, summary, categories, technologies, cover, coverAlt, featured, period, startedAt, accent } = project
  return { title, slug, order, tagline, summary, categories, technologies, cover, coverAlt, featured, period, startedAt, accent, projectType: project.projectType, sourceUrl: project.sourceUrl, liveUrl: project.liveUrl }
}

export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const overlap = (other: Project) =>
    other.technologies.filter((name) => project.technologies.includes(name)).length +
    2 * other.categories.filter((name) => project.categories.includes(name)).length
  return getProjects()
    .filter((other) => other.slug !== project.slug)
    .sort((a, b) => overlap(b) - overlap(a) || a.order - b.order)
    .slice(0, limit)
}

export function getAdjacentProjects(slug: string) {
  const projects = getProjects()
  const index = projects.findIndex((project) => project.slug === slug)
  return { previous: projects[index - 1], next: projects[index + 1] }
}

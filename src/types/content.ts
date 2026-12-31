import { z } from 'zod'

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words separated by hyphens')
const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'use YYYY-MM-DD'),
)

export const layers = ['interface', 'services', 'data', 'infrastructure'] as const
export type Layer = (typeof layers)[number]

export const architectureSchema = z.object({
  nodes: z.array(
    z.object({ id: slug, layer: z.enum(layers), label: z.string(), detail: z.string() }),
  ),
  edges: z.array(z.object({ from: slug, to: slug, via: z.string() })),
})
export type Architecture = z.infer<typeof architectureSchema>

export const projectSchema = z.object({
  title: z.string(),
  slug,
  order: z.number(),
  tagline: z.string().max(90),
  summary: z.string().min(60).max(260),
  metaDescription: z.string().min(80).max(165),
  categories: z.array(z.string()).min(1),
  industry: z.string(),
  role: z.string(),
  period: z.string(),
  startedAt: isoDate.optional(),
  contribution: z.string(),
  capabilities: z.array(z.string()).min(2),
  technologies: z.array(z.string()).min(1),
  cover: z.string().startsWith('/images/'),
  coverAlt: z.string(),
  coverIsConceptual: z.boolean().default(true),
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  featured: z.boolean().default(false),
  projectType: z.enum(['product', 'company', 'experiment']).default('product'),
  coverCaption: z.string().optional(),
  draft: z.boolean().default(false),
  liveUrl: z.url().optional(),
  sourceUrl: z.url().optional(),
  accessNote: z.string().optional(),
  relatedArticles: z.array(slug).default([]),
  architecture: architectureSchema.default({ nodes: [], edges: [] }),
}).superRefine((project, context) => {
  if (project.projectType === 'company' && (project.architecture.nodes.length || project.architecture.edges.length)) {
    context.addIssue({ code: 'custom', path: ['architecture'], message: 'Company projects may not publish architecture details.' })
  }
})
export type ProjectFrontmatter = z.infer<typeof projectSchema>
export interface Project extends ProjectFrontmatter {
  body: string
}

export const articleSchema = z.object({
  title: z.string(),
  slug,
  description: z.string().min(80).max(165),
  publishedAt: isoDate,
  updatedAt: isoDate.optional(),
  author: z.string(),
  category: z.string(),
  tags: z.array(z.string()).min(1),
  coverImage: z.string().startsWith('/images/'),
  coverAlt: z.string(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
})
export type ArticleFrontmatter = z.infer<typeof articleSchema>
export interface Article extends ArticleFrontmatter {
  body: string
  readingMinutes: number
}

export const experienceSchema = z.object({
  id: slug,
  company: z.string(),
  companyUrl: z.url(),
  logo: z.string().startsWith('/images/').optional(),
  role: z.string(),
  employmentType: z.string(),
  location: z.string(),
  start: z.string().regex(/^\d{4}(-\d{2})?$/),
  end: z.string().regex(/^\d{4}(-\d{2})?$/).nullable(),
  summary: z.string(),
  achievements: z.array(z.string()).min(1),
  technologies: z.array(z.string()),
  projects: z.array(slug),
})
export type Experience = z.infer<typeof experienceSchema>

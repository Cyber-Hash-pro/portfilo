import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { describe, expect, it } from 'vitest'
import { getArticles } from '@/lib/blog'
import { contentRoot } from '@/lib/content'
import { getHeadings } from '@/lib/mdx'
import { getProjects } from '@/lib/projects'
import { articleSchema, experienceSchema, projectSchema } from '@/types/content'

const template = (file: string) => fs.readFileSync(path.join(contentRoot, 'templates', file), 'utf8')

describe('templates', () => {
  it('are valid and start as drafts', () => {
    expect(articleSchema.parse(matter(template('article.mdx')).data).draft).toBe(true)
    expect(projectSchema.parse(matter(template('project.mdx')).data).draft).toBe(true)
    expect(() => experienceSchema.parse(JSON.parse(template('experience.json')))).not.toThrow()
  })
})

describe('published content', () => {
  it('keeps company architecture and implementation code out of published project data', () => {
    for (const project of getProjects().filter(({ projectType }) => projectType === 'company')) {
      expect(project.architecture).toEqual({ nodes: [], edges: [] })
      expect(project.body).not.toMatch(/<Architecture\b|^```|^## (?:Architecture|System design|Engineering decisions)/im)
    }
  })

  it('rejects company architecture while allowing independent project diagrams', () => {
    const company = getProjects().find(({ projectType }) => projectType === 'company')!
    const independent = getProjects().find(({ slug }) => slug === 'tunepal')!
    expect(() => projectSchema.parse({ ...company, architecture: independent.architecture })).toThrow(/Company projects/)
    expect(() => projectSchema.parse(independent)).not.toThrow()
  })
  it('never includes drafts', () => {
    expect([...getArticles(), ...getProjects()].some(({ draft }) => draft)).toBe(false)
  })

  it('only links to internal pages that exist', () => {
    const known = new Set([
      '/', '/about/', '/experience/', '/projects/', '/blog/', '/contact/', '/resume/',
      ...getProjects().map(({ slug }) => `/projects/${slug}/`),
      ...getArticles().map(({ slug }) => `/blog/${slug}/`),
    ])
    const links = [...getArticles(), ...getProjects()].flatMap(({ slug, body }) =>
      [...body.matchAll(/\]\((\/[^)#]*)/g)].map(([, href]) => ({ slug, href })),
    )
    expect(links.filter(({ href }) => !known.has(href))).toEqual([])
  })

  it('gives every article a table of contents with unique ids', () => {
    for (const { body } of getArticles()) {
      const ids = getHeadings(body).map(({ id }) => id)
      expect(ids.length).toBeGreaterThan(2)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })
})

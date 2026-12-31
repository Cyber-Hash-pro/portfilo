import { describe, expect, it } from 'vitest'
import { layoutArchitecture } from '@/lib/architecture'
import { filterProjects } from '@/lib/filters'
import { extraPages, pageHref, pageWindow, paginate } from '@/lib/pagination'
import { getProjects, toProjectCard } from '@/lib/projects'
import { searchEntries, type SearchEntry } from '@/lib/search'
import { slugify } from '@/lib/slug'

describe('pagination', () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8]

  it('returns the requested page and its range', () => {
    expect(paginate(items, 2, 6)).toMatchObject({ items: [7, 8], page: 2, pageCount: 2, from: 7, to: 8 })
  })

  it('clamps pages that do not exist', () => {
    expect(paginate(items, 99, 6).page).toBe(2)
    expect(paginate(items, Number.NaN, 6).page).toBe(1)
    expect(paginate([], 1, 6)).toMatchObject({ pageCount: 1, from: 0, to: 0 })
  })

  it('keeps page one at the collection URL', () => {
    expect(pageHref('/blog', 1)).toBe('/blog/')
    expect(pageHref('/blog', 2)).toBe('/blog/page/2/')
    expect(extraPages(6, 6)).toEqual([])
    expect(extraPages(13, 6)).toEqual([2, 3])
  })

  it('only uses a gap when it hides more than one page', () => {
    expect(pageWindow(1, 3)).toEqual([1, 2, 3])
    expect(pageWindow(5, 9)).toEqual([1, 'gap', 4, 5, 6, 'gap', 9])
    expect(pageWindow(4, 9)).toEqual([1, 2, 3, 4, 5, 'gap', 9])
  })
})

describe('project filters', () => {
  const projects = getProjects().map(toProjectCard)

  it('prioritizes the three main products before company work and experiments', () => {
    expect(projects.slice(0, 3).map(({ slug }) => slug)).toEqual(['cyber-ai', 'tunepal', 'mino'])
    const types = projects.map(({ projectType }) => projectType)
    expect(types.lastIndexOf('company')).toBeLessThan(types.indexOf('experiment'))
  })

  it('combines project type with technology and preserves recommended order', () => {
    const found = filterProjects(projects, { type: 'company', tech: 'Redis' })
    expect(found.map(({ slug }) => slug)).toContain('make-my-look')
    expect(found.every(({ projectType, technologies }) => projectType === 'company' && technologies.includes('Redis'))).toBe(true)
    expect(filterProjects(projects, {}).map(({ slug }) => slug)).toEqual(projects.map(({ slug }) => slug))
  })

  it('requires every filter to match', () => {
    const found = filterProjects(projects, { category: 'Backend', tech: 'RabbitMQ' })
    expect(found.length).toBeGreaterThan(0)
    for (const project of found) {
      expect(project.categories).toContain('Backend')
      expect(project.technologies).toContain('RabbitMQ')
    }
  })

  it('matches words in any order and case', () => {
    expect(filterProjects(projects, { q: 'NATIVE momo' }).map(({ slug }) => slug)).toEqual(['momos-app'])
    expect(filterProjects(projects, { q: 'no such project' })).toEqual([])
  })
})

describe('site search', () => {
  const entry = (title: string, keywords: string): SearchEntry => ({ type: 'Article', title, description: '', href: '/', keywords })

  it('ranks title matches above keyword matches', () => {
    const results = searchEntries([entry('Queues', 'redis'), entry('Redis basics', '')], 'redis')
    expect(results.map(({ title }) => title)).toEqual(['Redis basics', 'Queues'])
  })

  it('requires every word to match', () => {
    expect(searchEntries([entry('Redis basics', '')], 'redis kafka')).toEqual([])
  })
})

describe('slugify', () => {
  it('handles technology names', () => {
    expect(slugify('Node.js')).toBe('node-js')
    expect(slugify('Backend Engineering')).toBe('backend-engineering')
  })
})

describe('architecture layout', () => {
  it('keeps every node inside the diagram and draws every edge', () => {
    for (const { architecture } of getProjects()) {
      const { rows, edges } = layoutArchitecture(architecture)
      expect(edges).toHaveLength(architecture.edges.length)
      for (const item of rows.flatMap((row) => row.items)) {
        expect(item.left).toBeGreaterThanOrEqual(0)
        expect(item.left + item.width).toBeLessThanOrEqual(100.01)
      }
    }
  })
})

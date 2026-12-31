'use client'

import { EmptyResults, FilterButtons, SearchField, SelectField } from '@/components/ui/ArchiveControls'
import { useQueryState } from '@/hooks/useQueryState'
import { filterProjects, projectSorts } from '@/lib/filters'
import type { ProjectCardData } from '@/lib/projects'
import { ProjectCard } from './ProjectCard'

interface ProjectArchiveProps {
  projects: ProjectCardData[]
}

const PATH = '/projects/'
const keys = ['q', 'category', 'tech', 'sort', 'type'] as const

export function ProjectArchive({ projects }: ProjectArchiveProps) {
  const { query, update } = useQueryState()
  const filters = { q: query.get('q') ?? '', category: query.get('category') ?? '', tech: query.get('tech') ?? '', sort: query.get('sort') ?? '', type: query.get('type') ?? '' }
  const filtering = keys.some((key) => filters[key])

  const count = (values: string[]) => [...new Set(values)].sort((a, b) => values.filter((v) => v === b).length - values.filter((v) => v === a).length || a.localeCompare(b))
  const categories = count(projects.flatMap((project) => project.categories))
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) => a.localeCompare(b))

  const matches = filtering ? filterProjects(projects, filters) : projects
  const set = (key: (typeof keys)[number], replace = false) => (value: string) => update({ [key]: value }, { path: PATH, replace })
  const clear = () => update({ q: '', category: '', tech: '', sort: '', type: '' }, { path: PATH })

  return (
    <section aria-label="Project archive" className="shell pb-section">
      <div className="border-t border-line pt-6">
        <div role="group" aria-label="Project type" className="mb-6 flex flex-wrap gap-2">
          {[['', 'All projects'], ['product', 'Products'], ['company', 'Company work'], ['experiment', 'Experiments']].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filters.type === value} onClick={() => set('type')(value)} className={`min-h-11 rounded-base border px-4 font-medium transition-colors ${filters.type === value ? 'border-text bg-text text-bg' : 'border-line text-text-2 hover:border-text'}`}>{label}</button>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr_1fr]">
          <SearchField label="Search projects" placeholder="Try “queue” or “React”" value={filters.q} onChange={set('q', true)} />
          <SelectField label="Technology" value={filters.tech} onChange={set('tech')} options={[{ value: '', label: 'Any technology' }, ...technologies.map((name) => ({ value: name, label: name }))]} />
          <SelectField label="Sort by" value={filters.sort} onChange={set('sort')} options={projectSorts} />
        </div>
        <div className="mt-4"><FilterButtons label="Category" value={filters.category} options={categories} onChange={set('category')} /></div>
      </div>

      <div className="mb-8 mt-6 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
        <p role="status" className="text-text-2">
          {matches.length === 0 ? 'No projects found' : `Showing ${matches.length} of ${projects.length} projects`}
        </p>
        {filtering && <button type="button" onClick={clear} className="min-h-11 font-medium text-accent"><span className="link-line pb-0.5">Clear filters</span></button>}
      </div>

      {matches.length === 0 ? (
        <EmptyResults onClear={clear}>No project matches those filters.</EmptyResults>
      ) : (
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {matches.map((project, index) => <ProjectCard key={project.slug} project={project} priority={index < 2} />)}
        </div>
      )}
    </section>
  )
}

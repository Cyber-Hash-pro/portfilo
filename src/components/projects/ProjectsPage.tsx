import { PageHeader } from '@/components/ui/PageHeader'
import { getProjects, toProjectCard } from '@/lib/projects'
import { ProjectArchive } from './ProjectArchive'

export function ProjectsPage() {
  const crumbs = [{ label: 'Projects', href: '/projects/' }]
  return (
    <>
      <PageHeader title="Projects" intro="Independent products, company contributions and experiments. Explore the product, my role and the work delivered." crumbs={crumbs} />
      <ProjectArchive projects={getProjects().map(toProjectCard)} />
    </>
  )
}

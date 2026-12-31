import { ProjectsPage } from '@/components/projects/ProjectsPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Projects and Case Studies | Nilesh Patil',
  description: 'Case studies in backend architecture, AI agents, real-time systems and full-stack products, with architecture diagrams, decisions and trade-offs.',
  path: '/projects/',
  image: 'projects',
  noIndex: true,
})

export default function Page() {
  return <ProjectsPage />
}

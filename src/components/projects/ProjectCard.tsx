import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Artwork } from '@/components/ui/Artwork'
import type { ProjectCardData } from '@/lib/projects'

export function ProjectCard({ project, priority }: { project: ProjectCardData; priority?: boolean }) {
  return (
    <article className="group relative" data-nosnippet={project.projectType === 'company' ? '' : undefined}>
      <div className="aspect-[3/2] overflow-hidden rounded-base bg-bg-2">
        <Artwork
          src={project.cover}
          alt={project.coverAlt}
          priority={priority}
          sizes="(min-width: 1024px) 640px, (min-width: 640px) 45vw, 92vw"
          className="transition-transform duration-[400ms] ease-out group-hover:scale-[1.025]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <h2 className="text-title transition-colors duration-200 group-hover:text-accent">
          <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0">{project.title}</Link>
        </h2>
        <ArrowUpRight aria-hidden size={26} className="mt-1 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
      <p className="mt-2 text-lead leading-snug">{project.tagline}</p>
      <p className="mt-3 text-[0.9375rem] text-text-2">
        {project.projectType === 'company' && <span className="text-accent">Client contribution. </span>}
        {project.featured && <span className="text-accent">Featured. </span>}
        {project.categories.join(', ')}. {project.technologies.slice(0, 4).join(', ')}{project.technologies.length > 4 && ' and more'}.
      </p>
      <div className="relative z-10 mt-4 flex flex-wrap gap-x-6">
        {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-accent">GitHub<ArrowUpRight aria-hidden size={16} /></a>}
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-accent">Live site<ArrowUpRight aria-hidden size={16} /></a>}
      </div>
    </article>
  )
}

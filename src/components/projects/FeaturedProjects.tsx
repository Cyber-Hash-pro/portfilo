import Link from 'next/link'
import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { Artwork } from '@/components/ui/Artwork'
import { ArrowLink } from '@/components/ui/Button'
import { GitHubIcon } from '@/components/ui/Icons'
import type { Project } from '@/types/content'

function Cover({ project, sizes, className }: { project: Project; sizes: string; className?: string }) {
  return (
    <Link href={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden data-mask className={clsx('group/cover block overflow-hidden rounded-base bg-bg-2', className)}>
      <Artwork src={project.cover} alt="" sizes={sizes} className="transition-transform duration-[400ms] ease-out group-hover/cover:scale-[1.025]" />
    </Link>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-7">
      <ArrowLink href={`/projects/${project.slug}/`}>Read the {project.title} case study</ArrowLink>
      {project.sourceUrl && (
        <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-text-2 hover:text-accent">
          <GitHubIcon size={17} />Source code
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-text-2 hover:text-accent">
          Live site<ArrowUpRight aria-hidden size={17} />
        </a>
      )}
    </div>
  )
}

function Heading({ project, className }: { project: Project; className?: string }) {
  return (
    <>
      <h3 className={clsx('text-title', className)}>
        <Link href={`/projects/${project.slug}/`} className="hover:text-accent">{project.title}</Link>
      </h3>
      <p className="mt-2 text-text-2">{project.industry}. {project.role}.</p>
    </>
  )
}

function Capabilities({ project }: { project: Project }) {
  return (
    <ul className="space-y-2">
      {project.capabilities.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <span aria-hidden className="mt-[0.55em] h-px w-4 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}

const Stack = ({ project, limit = 6 }: { project: Project; limit?: number }) => (
  <p className="mt-5 text-[0.9375rem] text-text-2">{project.technologies.slice(0, limit).join(', ')}</p>
)

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const [lead, second, third, ...rest] = projects
  return (
    <section aria-labelledby="work-title" className="py-section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="work-title" data-reveal className="max-w-[14ch] text-section">Systems I have built</h2>
          <ArrowLink href="/projects/">See all projects</ArrowLink>
        </div>

        {lead && (
          <article className="mt-10 lg:mt-14">
            <Cover project={lead} sizes="(min-width: 1440px) 1320px, 92vw" className="aspect-[3/2]" />
            <div className="mt-7 grid gap-x-8 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-4"><Heading project={lead} className="lg:text-section" /></div>
              <div className="lg:col-span-5">
                <p className="text-lead leading-relaxed">{lead.summary}</p>
                <Stack project={lead} limit={8} />
                <ProjectLinks project={lead} />
              </div>
              <div className="lg:col-span-3"><Capabilities project={lead} /></div>
            </div>
          </article>
        )}

        {second && (
          <article className="mt-16 grid items-center gap-x-8 gap-y-7 lg:mt-28 lg:grid-cols-12">
            <Cover project={second} sizes="(min-width: 1024px) 760px, 92vw" className="aspect-[3/2] lg:order-2 lg:col-span-7" />
            <div className="lg:col-span-5 lg:pr-8">
              <Heading project={second} />
              <p className="mt-4 leading-relaxed">{second.summary}</p>
              <p className="mt-4 text-text-2">{second.contribution}</p>
              <Stack project={second} />
              <ProjectLinks project={second} />
            </div>
          </article>
        )}

        {third && (
          <article className="mt-16 grid items-end gap-x-8 gap-y-7 lg:mt-28 lg:grid-cols-2">
            <Cover project={third} sizes="(min-width: 1024px) 650px, 92vw" className="aspect-[3/2] lg:aspect-[5/4]" />
            <div className="lg:pl-8">
              <Heading project={third} />
              <p className="mt-4 leading-relaxed">{third.summary}</p>
              <div className="mt-6"><Capabilities project={third} /></div>
              <Stack project={third} />
              <ProjectLinks project={third} />
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2 lg:mt-28">
            {rest.map((project) => (
              <article key={project.slug}>
                <Cover project={project} sizes="(min-width: 768px) 640px, 92vw" className="aspect-[16/10]" />
                <div className="mt-6"><Heading project={project} /></div>
                <p className="mt-4 leading-relaxed">{project.summary}</p>
                <Stack project={project} />
                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
        )}
        <p className="mt-12 text-[0.9375rem] text-text-2">Project covers use original illustrations and edited previews. Company product previews contain illustrative sample content.</p>
      </div>
    </section>
  )
}

import Link from 'next/link'
import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { formatPeriod } from '@/lib/experience'
import type { Experience } from '@/types/content'

interface ExperienceTimelineProps {
  entries: Experience[]
  projectTitles: Record<string, string>
  detailed?: boolean
  headingLevel?: 'h2' | 'h3'
}

export function ExperienceTimeline({ entries, projectTitles, detailed, headingLevel: Heading = 'h3' }: ExperienceTimelineProps) {
  return (
    <ol>
      {entries.map((entry) => (
        <li key={entry.id} id={entry.id} className="group/entry relative grid gap-x-8 gap-y-4 border-t border-line py-10 lg:grid-cols-12 lg:py-14">
          <span aria-hidden data-draw="x" className="absolute inset-x-0 -top-px h-0.5 origin-left bg-accent" />
          <div className="lg:col-span-3">
            <p className="font-display text-heading font-medium leading-tight">{formatPeriod(entry.start, entry.end)}</p>
            <p className="mt-1.5 text-text-2">{[entry.employmentType, entry.location].filter(Boolean).join(', ')}</p>
          </div>
          <div className="lg:col-span-9">
            {entry.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={entry.logo} alt={`${entry.company} logo`} width={56} height={56} className="mb-4 size-14 rounded-base bg-white object-contain p-2" />
            ) : entry.id === 'lavange' ? <span aria-hidden className="mb-4 inline-flex size-14 items-center justify-center rounded-base border border-line bg-bg-2 font-display text-title">L</span> : null}
            <Heading className="text-title transition-colors duration-300 group-hover/entry:text-accent">{entry.company}</Heading>
            <p className="mt-1 text-lead">{entry.role}</p>
            <div className="mt-5 grid gap-x-8 gap-y-6 lg:grid-cols-9" data-nosnippet={entry.id === 'creuto' || entry.id === 'creuto-internship' ? '' : undefined}>
              <p className="leading-relaxed text-text-2 lg:col-span-4">{entry.summary}</p>
              <ul className="space-y-3 lg:col-span-5">
                {(detailed ? entry.achievements : entry.achievements.slice(0, 3)).map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {entry.technologies.length > 0 && <p className="mt-6 max-w-[60rem] text-[0.9375rem] text-text-2">
              <span className="text-text">Technologies: </span>
              {(detailed ? entry.technologies : entry.technologies.slice(0, 8)).join(', ')}
            </p>}
            <ul className={clsx('mt-3 flex flex-wrap gap-x-6', !detailed && 'max-sm:hidden')} data-nosnippet={entry.id === 'creuto' || entry.id === 'creuto-internship' ? '' : undefined}>
              {entry.projects.map((slug) => (
                <li key={slug}>
                  <Link href={`/projects/${slug}/`} className="inline-flex min-h-11 items-center font-medium hover:text-accent">
                    <span className="link-line pb-0.5">{projectTitles[slug]}</span>
                  </Link>
                </li>
              ))}
              {detailed && (
                <li>
                  <a href={entry.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-text-2 hover:text-accent">
                    {new URL(entry.companyUrl).host}<ArrowUpRight aria-hidden size={16} />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

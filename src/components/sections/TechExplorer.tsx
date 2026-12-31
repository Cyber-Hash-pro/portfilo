'use client'

import { useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import type { SkillGroup } from '@content/profile/skills'

interface TechExplorerProps {
  groups: SkillGroup[]
  projects: { slug: string; title: string; tagline: string }[]
  initial?: string
}

export function TechExplorer({ groups, projects, initial = 'RabbitMQ' }: TechExplorerProps) {
  const [selected, setSelected] = useState(initial)
  const skill = groups.flatMap((group) => group.skills).find(({ name }) => name === selected)
  const related = projects.filter(({ slug }) => skill?.projects.includes(slug))

  return (
    <div className="mt-10 grid gap-x-8 gap-y-8 lg:mt-14 lg:grid-cols-12">
      <dl className="lg:col-span-7">
        {groups.map((group) => (
          <div key={group.name} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[10.5rem_1fr]">
            <dt className="pt-2 text-text-2">{group.name}</dt>
            <dd className="flex flex-wrap gap-x-1">
              {group.skills.map(({ name }) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === selected}
                  aria-controls="technology-detail"
                  onClick={() => setSelected(name)}
                  className={clsx(
                    'min-h-11 rounded-base px-3 font-display text-[1.1875rem] font-medium transition-colors duration-200',
                    name === selected ? 'bg-accent text-on-accent' : 'hover:bg-bg-2 hover:text-accent',
                  )}
                >
                  {name}
                </button>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="lg:col-span-5">
        <div id="technology-detail" aria-live="polite" className="rounded-base border border-line bg-surface p-6 max-lg:sticky max-lg:bottom-4 lg:sticky lg:top-28 lg:p-8">
          {skill && (
            <>
              <p className="font-display text-title font-semibold leading-tight tracking-tight">{skill.name}</p>
              <p className="mt-2 text-lead leading-snug text-text-2">{skill.use}</p>
              {related.length > 0 ? (
                <>
                  <p className="mt-6 text-text-2">Used in{skill.work && ' my work at Creuto Cloud, and in'}</p>
                  <ul className="mt-1">
                    {related.map((project) => (
                      <li key={project.slug} className="border-t border-line first:border-t-0">
                        <Link href={`/projects/${project.slug}/`} className="group flex min-h-11 flex-col justify-center py-2">
                          <span className="font-medium group-hover:text-accent">{project.title}</span>
                          <span className="text-[0.9375rem] leading-snug text-text-2 max-lg:hidden">{project.tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-6 text-text-2">Used across my broader engineering work.</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

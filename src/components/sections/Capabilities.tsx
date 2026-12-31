import Link from 'next/link'
import { Bot, Database, Layers, Route, ShieldCheck, Workflow } from 'lucide-react'
import { capabilities } from '@content/profile/capabilities'
import { RequestFlow } from './RequestFlow'

const icons = { layers: Layers, route: Route, database: Database, bot: Bot, workflow: Workflow, shield: ShieldCheck }

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="shell py-section">
      <h2 id="capabilities-title" data-reveal className="max-w-[17ch] text-section">How I approach the work</h2>
      <div data-stagger className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {capabilities.map(({ icon, title, body, project }) => {
          const Icon = icons[icon]
          return (
            <div key={title} className="group border-t border-line pt-5">
              <h3 className="flex items-center gap-3 text-heading">
                <Icon aria-hidden size={23} strokeWidth={1.75} className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                {title}
              </h3>
              <p className="mt-3 text-text-2">{body}</p>
              <p className="mt-1">
                <Link href={`/projects/${project.slug}/`} className="inline-flex min-h-11 items-center hover:text-accent">
                  <span className="link-line pb-0.5">Seen in {project.label}</span>
                </Link>
              </p>
            </div>
          )
        })}
      </div>
      <div data-reveal className="mt-14"><RequestFlow /></div>
    </section>
  )
}

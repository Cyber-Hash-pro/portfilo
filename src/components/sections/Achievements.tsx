'use client'

import { useEffect, useState } from 'react'
import { Award, X } from 'lucide-react'
import { achievements } from '@content/profile/achievements'
import { profile } from '@content/profile/profile'
import { ArrowLink } from '@/components/ui/Button'

export function Achievements() {
  const [certOpen, setCertOpen] = useState(false)

  useEffect(() => {
    if (!certOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [certOpen])

  return (
    <section aria-labelledby="achievements-title" className="border-y border-line bg-bg-2 py-section">
      <div className="shell grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <h2 id="achievements-title" data-reveal className="text-section lg:col-span-4">Selected milestones</h2>
        <ul className="lg:col-span-8">
          {achievements.map(({ title, context, body, href, linkLabel }) => {
            const isCertificate = body.includes('Credential ID 9808d600')
            return (
              <li key={title} data-reveal className="grid gap-x-8 gap-y-2 border-t border-line-strong py-7 md:grid-cols-8">
                <div className="md:col-span-4">
                  <h3 className="text-heading">{title}</h3>
                  <p className="mt-1.5 text-text-2">{context}</p>
                </div>
                <div className="md:col-span-4">
                  <p>{body}</p>
                  {href && <ArrowLink href={href} className="mt-1">{linkLabel}</ArrowLink>}
                  {isCertificate && (
                    <button
                      type="button"
                      onClick={() => setCertOpen(true)}
                      className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-base border border-accent/60 bg-surface px-3.5 py-1.5 text-sm font-medium text-text transition hover:border-accent hover:text-accent"
                    >
                      <Award aria-hidden size={16} className="text-accent" />
                      View certificate
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {certOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Job Ready Cohort Certificate"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCertOpen(false)
          }}
        >
          <div className="relative w-full max-w-xl rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setCertOpen(false)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-lg text-text-2 hover:bg-bg-2 hover:text-text"
            >
              <X size={18} />
            </button>

            <div className="rounded-xl border border-accent/35 bg-bg-2 p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                <Award size={15} />
                Certificate of Completion
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-text">
                Job Ready Cohort, Full Stack Development
              </h3>
              <p className="mt-2 text-sm text-text-2">Awarded to</p>
              <p className="mt-0.5 font-display text-xl font-medium text-text">{profile.name}</p>
              <p className="mt-4 text-sm leading-relaxed text-text-2">
                For completing the cohort curriculum covering frontend, backend, and DevOps engineering.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 font-mono text-xs text-text-2">
                <span>Issuer: Sheryians Coding School · 2025</span>
                <span className="text-text">Credential ID: 9808d600</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

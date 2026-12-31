import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="shell grid min-h-[70svh] content-center py-section">
      <h1 className="max-w-[14ch] text-page">This page is not connected to anything</h1>
      <p className="mt-6 max-w-[36rem] text-lead text-text-2">The address may have changed, or there may be a typo in the link. These two pages lead to everything else.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" arrow>Go to the homepage</ButtonLink>
        <ButtonLink href="/projects/" variant="secondary">Browse projects</ButtonLink>
      </div>
    </section>
  )
}

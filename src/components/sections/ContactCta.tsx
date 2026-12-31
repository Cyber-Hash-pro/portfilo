import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { ButtonLink } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { BookingCard } from '@/components/ui/BookingCard'

interface ContactCtaProps {
  title?: string
  body?: string
}

export function ContactCta({
  title = 'Tell me what you are building',
  body = `${profile.availability}. I read every message myself.`,
}: ContactCtaProps) {
  return (
    <section aria-labelledby="contact-title" className="relative overflow-clip border-t border-line">
      <div aria-hidden className="absolute -bottom-1/2 right-0 h-full w-2/3 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_14%,transparent),transparent)]" />
      <div className="shell relative grid items-end gap-10 py-section lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-title" data-reveal className="max-w-[14ch] text-page">{title}</h2>
          <p className="mt-6 max-w-[36rem] text-lead text-text-2">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`tel:${profile.phone}`} arrow>Call {profile.phone}</ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary">Email me</ButtonLink>
            <CopyEmail email={profile.email} />
            <ButtonLink href={resume.file} variant="secondary" external>View resume</ButtonLink>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 text-text-2">
            <a href={`tel:${profile.phone}`} className="inline-flex min-h-11 items-center font-medium text-text hover:text-accent">{profile.phone}</a>
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center hover:text-accent">{profile.email}</a>
            <a href={socialLinks.linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-accent"><span className="link-line pb-0.5">LinkedIn</span></a>
            <a href={socialLinks.github.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-accent"><span className="link-line pb-0.5">GitHub</span></a>
          </p>
        </div>
        <div className="mt-8 lg:col-span-5">
          <BookingCard />
        </div>
      </div>
    </section>
  )
}

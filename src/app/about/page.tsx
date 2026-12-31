import { profile } from '@content/profile/profile'
import { skillGroups } from '@content/profile/skills'
import { ContactCta } from '@/components/sections/ContactCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { Artwork } from '@/components/ui/Artwork'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ArrowLink } from '@/components/ui/Button'
import { pageMetadata } from '@/lib/metadata'
import { profilePageData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'About Nilesh Patil | Full-Stack and AI Developer',
  description: 'Nilesh Patil is a Full-Stack & AI developer from Jalgaon, Maharashtra, building backend systems at Creuto Cloud (Bhubaneswar) and open to roles in Pune, Mumbai, Bengaluru, and remote.',
  path: '/about/',
  image: 'about',
})

export default function AboutPage() {
  const { education } = profile
  return (
    <>
      <JsonLd data={profilePageData} />
      <header className="shell grid gap-x-8 gap-y-10 pb-section pt-6 lg:grid-cols-12 lg:pt-10">
        <div className="lg:col-span-7">
          <Breadcrumbs items={[{ label: 'About', href: '/about/' }]} />
          <h1 className="enter mt-6 max-w-[13ch] text-page lg:mt-10">I like the part users never see</h1>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lead leading-relaxed text-text-2">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ArrowLink href="/experience/" className="mt-6">See my experience</ArrowLink>
        </div>
        <figure className="max-w-md lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <div className="overflow-hidden rounded-base">
            <Artwork src="/images/artwork/studio.webp" alt="Illustration of an engineer at a desk, seen from behind in evening light" priority width={1024} height={1536} sizes="(min-width: 1024px) 420px, 90vw" className="aspect-[4/5]" />
          </div>
          <figcaption className="mt-3 text-sm text-text-2">An illustration, not a photograph of me.</figcaption>
        </figure>
      </header>

      <section aria-labelledby="journey-title" className="border-y border-line bg-bg-2 py-section">
        <div className="shell grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <h2 id="journey-title" data-reveal className="text-section lg:col-span-4">How I got here</h2>
          <ol className="relative pl-8 lg:col-span-8 lg:pl-12">
            <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line-strong"><span data-draw className="block size-full origin-top bg-accent" /></span>
            {profile.journey.map(({ period, title, body }) => (
              <li key={period} className="grid gap-x-8 gap-y-1 pb-12 last:pb-0 md:grid-cols-[6rem_1fr]">
                <p className="font-display text-heading font-medium text-accent">{period}</p>
                <div><h3 className="text-heading">{title}</h3><p className="mt-2 text-text-2">{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="shell py-section">
        <h2 id="principles-title" data-reveal className="max-w-[16ch] text-section">Rules I come back to</h2>
        <div className="mt-10 lg:mt-14">
          {profile.principles.map(({ title, body }) => (
            <div key={title} data-reveal className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
              <h3 className="text-title lg:col-span-6">{title}</h3>
              <p className="text-lead leading-relaxed text-text-2 lg:col-span-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="background-title" className="border-t border-line bg-bg-2 py-section">
        <div className="shell">
          <h2 id="background-title" className="sr-only">Background</h2>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-heading">Education</h3>
              <p className="mt-3">{education.degree}, {education.field}</p>
              <p className="mt-1 text-text-2">{education.institution}, {education.location}. {education.period}.</p>
            </div>
            <div>
              <h3 className="text-heading">Tools I reach for</h3>
              <ul className="mt-3 space-y-1">{['NestJS', 'TypeScript', 'RabbitMQ', 'LangGraph', 'Docker'].filter((name) => skillGroups.some((group) => group.skills.some((skill) => skill.name === name))).map((name) => <li key={name}>{name}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-heading">What I am exploring</h3>
              <ul className="mt-3 space-y-1">{profile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-heading">What I am looking for</h3>
              <p className="mt-3 text-text-2">{profile.goals}</p>
            </div>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  )
}

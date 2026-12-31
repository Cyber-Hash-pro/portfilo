import { profile, resume } from '@content/profile/profile'
import { ContactCta } from '@/components/sections/ContactCta'
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline'
import { ButtonLink } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { experience } from '@/lib/experience'
import { pageMetadata } from '@/lib/metadata'
import { getProjects } from '@/lib/projects'

export const metadata = pageMetadata({
  title: 'Experience | Nilesh Patil, Full-Stack Developer',
  description: 'Nilesh Patil’s experience building multi-tenant CRM, notification and analytics services at Creuto Cloud, along with independent full-stack and AI products.',
  path: '/experience/',
  image: 'experience',
})

export default function ExperiencePage() {
  const { education } = profile
  return (
    <>
      <PageHeader title="Experience" intro="Full-stack and backend engineering at Creuto Cloud, an earlier internship at Lavange, and independent AI products." crumbs={[{ label: 'Experience', href: '/experience/' }]}>
        <ButtonLink href={resume.file} external variant="secondary" className="mt-7">View resume</ButtonLink>
      </PageHeader>
      <div className="shell pb-section">
        <ExperienceTimeline detailed headingLevel="h2" entries={experience} projectTitles={Object.fromEntries(getProjects().map(({ slug, title }) => [slug, title]))} />
        <section aria-labelledby="education-title" className="grid gap-x-8 gap-y-4 border-y border-line py-10 lg:grid-cols-12 lg:py-14">
          <h2 id="education-title" className="text-heading lg:col-span-3">Education and training</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:col-span-9">
            <div>
              <h3 className="text-heading">{education.degree}, {education.field}</h3>
              <p className="mt-2 text-text-2">{education.institution}, {education.location}</p>
              <p className="text-text-2">{education.period}</p>
            </div>
            <div>
              <h3 className="text-heading">Job Ready Cohort, Full Stack Development</h3>
              <p className="mt-2 text-text-2">Sheryians Coding School, 2025</p>
              <p className="text-text-2">Credential ID 9808d600</p>
            </div>
          </div>
        </section>
      </div>
      <ContactCta />
    </>
  )
}

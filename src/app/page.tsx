import { profile } from '@content/profile/profile'
import { skillGroups } from '@content/profile/skills'
import { FeaturedProjects } from '@/components/projects/FeaturedProjects'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { Achievements } from '@/components/sections/Achievements'
import { Capabilities } from '@/components/sections/Capabilities'
import { ContactCta } from '@/components/sections/ContactCta'
import { Credibility } from '@/components/sections/Credibility'
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline'
import { Hero } from '@/components/sections/Hero'
import { LatestArticles } from '@/components/sections/LatestArticles'
import { TechExplorer } from '@/components/sections/TechExplorer'
import { JsonLd } from '@/components/seo/JsonLd'
import { ArrowLink } from '@/components/ui/Button'
import { getArticles } from '@/lib/blog'
import { experience } from '@/lib/experience'
import { pageMetadata } from '@/lib/metadata'
import { getFeaturedProjects, getProjects } from '@/lib/projects'
import { homeData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: `${profile.name}, Full-Stack Developer | Backend and AI Systems`,
  description:
    'Nilesh Patil builds NestJS and Node.js services, event-driven systems, LLM agents and React interfaces. See his projects, experience and technical writing.',
  path: '/',
})

export default function HomePage() {
  const projects = getProjects()
  return (
    <>
      <JsonLd data={homeData} />
      <Hero projects={projects} />
      <Credibility />
      <AboutPreview />
      <div className="border-t border-line"><FeaturedProjects projects={getFeaturedProjects()} /></div>
      <section aria-labelledby="experience-title" className="border-t border-line bg-bg-2 py-section">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-14">
            <h2 id="experience-title" data-reveal className="text-section">Experience</h2>
            <ArrowLink href="/experience/">See full experience</ArrowLink>
          </div>
          <ExperienceTimeline entries={experience.filter(({ id }) => id === 'creuto')} projectTitles={Object.fromEntries(projects.map(({ slug, title }) => [slug, title]))} />
        </div>
      </section>
      <section aria-labelledby="skills-title" className="shell border-b border-line py-section">
        <h2 id="skills-title" data-reveal className="max-w-[17ch] text-section">What I use, and where I used it</h2>
        <p className="mt-5 max-w-[36rem] text-lead text-text-2">Choose a technology to see what I used it for.</p>
        <TechExplorer groups={skillGroups} projects={projects.map(({ slug, title, tagline }) => ({ slug, title, tagline }))} />
      </section>
      <Capabilities />
      <Achievements />
      <LatestArticles articles={getArticles().slice(0, 4)} />
      <ContactCta />
    </>
  )
}

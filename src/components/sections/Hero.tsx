import Link from 'next/link'
import { CalendarDays, Mail, Phone } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { HeroStage } from '@/components/three/HeroStage'
import { ButtonLink } from '@/components/ui/Button'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/ui/Icons'
import type { Project } from '@/types/content'

const link = 'inline-flex min-h-11 items-center gap-2 text-text-2 transition-colors duration-200 hover:text-accent'

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as React.CSSProperties

export function Hero({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="hero-title" className="overflow-clip">
      <div className="shell grid items-center gap-x-6 gap-y-8 pb-12 pt-6 lg:min-h-[min(calc(100svh-var(--header)),54rem)] lg:grid-cols-12 lg:py-8">
        <div className="lg:col-span-7">
          <p className="enter mb-4 flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-text-2" style={delay(-40)}>
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" aria-hidden="true" />
            {profile.availability}
          </p>
          <p className="enter font-display text-heading leading-snug">
            <span className="font-semibold">{profile.name}</span>
            <span className="block text-text-2">{profile.title} at Creuto Cloud</span>
          </p>
          <h1 id="hero-title" className="enter mt-5 max-w-[13ch] text-hero" style={delay(70)}>
            {profile.headline}
          </h1>
          <p className="enter mt-6 max-w-[34rem] text-lead leading-relaxed text-text-2" style={delay(140)}>
            {profile.intro}
          </p>
          <div className="enter mt-7 flex flex-wrap gap-3" style={delay(200)}>
            <ButtonLink href="/projects/" arrow>Explore my work</ButtonLink>
            <ButtonLink href={resume.file} variant="secondary" external>Resume (PDF)</ButtonLink>
          </div>
          <div className="enter mt-5 flex flex-wrap items-center gap-3" style={delay(230)}>
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-base border border-accent/45 bg-surface px-4 py-2 font-medium text-text transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Phone aria-hidden size={17} className="shrink-0 text-accent" />
              <span>{profile.phone}</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-base border border-line-strong bg-surface px-4 py-2 font-medium text-text transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Mail aria-hidden size={17} className="shrink-0 text-accent" />
              <span>{profile.email}</span>
            </a>
            <a
              href={socialLinks.calendar.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-base border border-line-strong bg-surface px-4 py-2 font-medium text-text transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <CalendarDays aria-hidden size={17} className="shrink-0 text-accent" />
              <span>Book 15-min call</span>
            </a>
          </div>
          <ul className="enter mt-3 flex flex-wrap items-center gap-x-6" style={delay(260)}>
            <li><a href={socialLinks.instagram.href} target="_blank" rel="noopener noreferrer" className={link}><InstagramIcon size={18} />Instagram</a></li>
            <li><a href={socialLinks.github.href} target="_blank" rel="noopener noreferrer" className={link}><GitHubIcon size={18} />GitHub</a></li>
            <li><a href={socialLinks.linkedin.href} target="_blank" rel="noopener noreferrer" className={link}><LinkedInIcon size={18} />LinkedIn</a></li>
            <li><Link href="/contact/" className={link}>Contact</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-5 lg:-mr-10 lg:scale-[1.06] xl:-mr-14">
          <HeroStage projects={projects} />
        </div>
      </div>
    </section>
  )
}

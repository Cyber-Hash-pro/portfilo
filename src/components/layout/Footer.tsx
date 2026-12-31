import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { navigation } from '@/lib/site'

const link = 'inline-flex min-h-11 items-center text-text-2 transition-colors duration-200 hover:text-accent'

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-bg-2 pt-14">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <p className="max-w-[24ch] font-display text-title font-medium leading-tight tracking-tight">{profile.statement}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href={`tel:${profile.phone}`} className="inline-flex min-h-11 items-center text-lg font-medium text-accent">
                <span className="link-line pb-0.5">{profile.phone}</span>
              </a>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center text-lg text-accent">
                <span className="link-line pb-0.5">{profile.email}</span>
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="columns-2 gap-8">
              {navigation.map(({ label, href }) => (
                <li key={href}><Link href={href} className={link}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <ul className="columns-2 gap-8 lg:col-span-3">
            <li><a href={socialLinks.github.href} className={link} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={socialLinks.linkedin.href} className={link} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={socialLinks.instagram.href} className={link} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={resume.file} className={link} target="_blank" rel="noopener">Resume (PDF)</a></li>
            <li><a href="/rss.xml" className={link}>RSS feed</a></li>
            <li><a href="/llms-full.txt" className={link}>LLMs context</a></li>
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line py-4 text-[0.9375rem] text-text-2">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-2 hover:text-accent">
            Back to top
            <ArrowUp aria-hidden size={16} className="transition-transform duration-200 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none -mb-[0.21em] select-none whitespace-nowrap text-center font-display text-[17.2vw] font-bold leading-none tracking-[-0.055em] text-line">
        {profile.name}
      </p>
    </footer>
  )
}

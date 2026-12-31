import { ArrowUpRight, Phone } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ButtonLink } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { pageMetadata } from '@/lib/metadata'
import { BookingCard } from '@/components/ui/BookingCard'
import { ContactForm } from '@/components/ui/ContactForm'

export const metadata = pageMetadata({
  title: 'Contact Nilesh Patil | Full-Stack Developer',
  description: 'Get in touch with Nilesh Patil (Jalgaon, Pune, Bhubaneswar, and remote India) for full-time engineering roles or freelance projects. Email, LinkedIn, GitHub and a 15-minute call booking link.',
  path: '/contact/',
})

const details = [
  { ...socialLinks.instagram, note: 'Updates and everyday work' },
  { ...socialLinks.linkedin, note: 'Career history and messages' },
  { ...socialLinks.github, note: 'Code and open source' },
  { ...socialLinks.calendar, note: 'Pick a time that suits you' },
  { label: 'Resume', href: resume.file, handle: 'PDF', note: 'Experience and selected projects' },
]

export default function ContactPage() {
  return (
    <div className="shell pb-section pt-6 lg:pt-10">
      <Breadcrumbs items={[{ label: 'Contact', href: '/contact/' }]} />
      <h1 className="enter mt-6 max-w-[13ch] text-page lg:mt-10">Tell me what you are building</h1>
      <p className="mt-6 max-w-[38rem] text-lead leading-relaxed text-text-2">
        {profile.availability}. A sentence about the role or the problem is a good start.
      </p>
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border-t border-line pt-10">
            <h2 className="text-heading">Phone</h2>
            <a href={`tel:${profile.phone}`} className="mt-2 inline-flex items-center gap-3 font-display text-section font-semibold leading-tight tracking-tight hover:text-accent">
              <Phone aria-hidden size={26} className="shrink-0 text-accent" />
              {profile.phone}
            </a>
            <h2 className="mt-8 text-heading">Email</h2>
            <a href={`mailto:${profile.email}`} className="mt-2 inline-block max-w-full break-words font-display text-section font-semibold leading-tight tracking-tight hover:text-accent">{profile.email}</a>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`tel:${profile.phone}`} arrow>Call now</ButtonLink>
              <ButtonLink href={`mailto:${profile.email}`} variant="secondary">Open email app</ButtonLink>
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <h2 className="mt-16 text-heading">Elsewhere</h2>
          <ul className="mt-4">
            {details.map(({ label, href, handle, note }) => (
              <li key={label} className="border-t border-line last:border-b">
                <a href={href} target="_blank" rel="noopener noreferrer" className="group grid min-h-16 grid-cols-[1fr_auto] items-center gap-x-6 py-4 md:grid-cols-[2fr_2fr_1.4fr_auto]">
                  <span className="font-display text-heading font-medium group-hover:text-accent">{label}</span>
                  <span className="text-text-2 max-md:col-start-1 max-md:row-start-2">{note}</span>
                  <span className="text-text-2 max-md:hidden">{handle}</span>
                  <ArrowUpRight aria-hidden size={22} className="text-accent transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 max-md:row-span-2" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-text-2">
            Based in {profile.location}; working with Creuto Cloud (Bhubaneswar) and available for full-time roles or freelance projects in Pune, Mumbai, Bengaluru, and remote teams (IST, UTC+5:30).
          </p>
        </div>
        <div className="space-y-8 lg:col-span-5">
          <ContactForm />
          <div>
            <h2 className="mb-4 text-heading">Book a Call</h2>
            <BookingCard />
          </div>
        </div>
      </div>
    </div>
  )
}

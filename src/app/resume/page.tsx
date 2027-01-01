import { Download, ExternalLink } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { Artwork } from '@/components/ui/Artwork'
import { ButtonLink } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { pageMetadata } from '@/lib/metadata'
import { formatDate } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Resume | Nilesh Patil, Full-Stack and AI Developer',
  description: 'Preview or download Nilesh Patil’s resume: backend and full-stack experience at Creuto Cloud, selected projects, skills and education.',
  path: '/resume/',
})

export default function ResumePage() {
  return (
    <>
      <PageHeader title="Resume" intro={`${profile.name}, ${profile.title}. ${profile.currentRole} at ${profile.employer}.`} crumbs={[{ label: 'Resume', href: '/resume/' }]}>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={resume.file} download><Download aria-hidden size={18} />Download PDF</ButtonLink>
          <ButtonLink href={resume.file} external variant="secondary"><ExternalLink aria-hidden size={18} />Open in new tab</ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`} variant="secondary">Email me</ButtonLink>
        </div>
        <p className="mt-4 text-text-2">Updated <time dateTime={resume.updatedAt}>{formatDate(resume.updatedAt)}</time></p>
      </PageHeader>
      <div className="shell pb-section">
        <a href={resume.file} target="_blank" rel="noopener" className="mx-auto block max-w-[56rem] overflow-hidden rounded-base border border-line-strong bg-white" aria-label="Open the resume PDF">
          <Artwork
            src="/images/resume/preview.webp"
            alt={`Preview of ${profile.name}’s resume. The PDF contains selectable text.`}
            width={1187}
            height={1536}
            priority
            sizes="(min-width: 1024px) 896px, 92vw"
            className="h-auto w-full"
          />
        </a>
      </div>
    </>
  )
}

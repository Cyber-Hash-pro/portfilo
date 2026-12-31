import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram'
import { ContactCta } from '@/components/sections/ContactCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { Artwork } from '@/components/ui/Artwork'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { GitHubIcon } from '@/components/ui/Icons'
import { getArticle, toArticleCard } from '@/lib/blog'
import { renderMdx } from '@/lib/mdx'
import { projectPageMetadata } from '@/lib/metadata'
import { getAdjacentProjects, getProject, getProjects, getRelatedProjects } from '@/lib/projects'
import { projectData } from '@/lib/structured-data'
import type { Project } from '@/types/content'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }))

async function load(params: Props['params']): Promise<Project> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await load(params)
  return projectPageMetadata(project)
}

const external = { target: '_blank', rel: 'noopener noreferrer' }
const actionLink = 'inline-flex min-h-12 items-center gap-2.5 rounded-base border border-line-strong px-5 font-medium transition-colors duration-200 hover:border-text hover:bg-bg-2'

export default async function ProjectPage({ params }: Props) {
  const project = await load(params)
  const { previous, next } = getAdjacentProjects(project.slug)
  const related = getRelatedProjects(project)
  const articles = project.projectType === 'company' ? [] : project.relatedArticles.flatMap((slug) => getArticle(slug) ?? [])
  const content = await renderMdx(project.body, {
    Architecture: () => project.projectType === 'company' ? null : <ArchitectureDiagram architecture={project.architecture} title={project.title} />,
  })
  const facts = [
    ['My role', project.role],
    ['Timeline', project.period],
    ['Industry', project.industry],
    ['Category', project.categories.join(', ')],
  ]

  return (
    <>
      {project.projectType !== 'company' && <JsonLd data={projectData(project)} />}
      <article>
        <header className="shell pt-6 lg:pt-10">
          <Breadcrumbs items={[{ label: 'Projects', href: '/projects/' }, { label: project.title, href: `/projects/${project.slug}/` }]} />
          <div className="mt-6 grid gap-x-8 gap-y-6 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <h1 className="enter text-page lg:col-span-6">{project.title}</h1>
            <p className="enter text-lead leading-relaxed text-text-2 lg:col-span-6">{project.summary}</p>
          </div>
          {(project.liveUrl || project.sourceUrl) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && <a href={project.liveUrl} {...external} className={actionLink}>Visit live site<ArrowUpRight aria-hidden size={18} /></a>}
              {project.sourceUrl && <a href={project.sourceUrl} {...external} className={actionLink}><GitHubIcon size={18} />View source</a>}
            </div>
          )}
          <div className="mt-10 aspect-[3/2] overflow-hidden rounded-base bg-bg-2">
            <Artwork src={project.cover} alt={project.coverAlt} priority sizes="(min-width: 1440px) 1320px, 92vw" />
          </div>
          {(project.coverCaption || project.coverIsConceptual) && <p className="mt-3 text-sm text-text-2">{project.coverCaption ?? 'Conceptual artwork, not a product screenshot.'}</p>}
        </header>

        <div className="shell grid gap-x-8 gap-y-12 py-12 lg:grid-cols-12 lg:py-20">
          <aside aria-label="Project facts" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 lg:max-w-[20rem]">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
                {facts.map(([term, value]) => (
                  <div key={term}><dt className="text-[0.9375rem] text-text-2">{term}</dt><dd className="font-medium">{value}</dd></div>
                ))}
                <div className="col-span-2 lg:col-span-1"><dt className="text-[0.9375rem] text-text-2">Technologies</dt><dd className="font-medium">{project.technologies.join(', ')}</dd></div>
              </dl>
              {project.accessNote && <p className="mt-6 border-t border-line pt-5 text-[0.9375rem] text-text-2">{project.accessNote}</p>}
            </div>
          </aside>
          <div className="prose min-w-0 lg:col-span-8 [&>h2:first-child]:mt-0">{content}</div>
        </div>
      </article>

      {articles.length > 0 && (
        <section aria-labelledby="related-articles" className="border-t border-line bg-bg-2 py-section">
          <div className="shell">
            <h2 id="related-articles" className="text-section">Related reading</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {articles.map((article) => <ArticleCard key={article.slug} article={toArticleCard(article)} headingLevel="h3" />)}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="more-projects" className="shell py-section">
        <h2 id="more-projects" className="text-section">Similar projects</h2>
        <ul className="mt-8">
          {related.map((other) => (
            <li key={other.slug} className="border-t border-line last:border-b">
              <Link href={`/projects/${other.slug}/`} className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-12 md:items-baseline">
                <span className="font-display text-title font-semibold leading-tight group-hover:text-accent md:col-span-5">{other.title}</span>
                <span className="text-text-2 md:col-span-7">{other.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="Project navigation" className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          {previous ? <Link href={`/projects/${previous.slug}/`} rel="prev" className="inline-flex min-h-11 items-center gap-2 hover:text-accent"><ArrowLeft aria-hidden size={18} />{previous.title}</Link> : <span />}
          <Link href="/projects/" className="inline-flex min-h-11 items-center text-text-2 hover:text-accent">All projects</Link>
          {next ? <Link href={`/projects/${next.slug}/`} rel="next" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">{next.title}<ArrowRight aria-hidden size={18} /></Link> : <span />}
        </nav>
      </section>
      <ContactCta title="Want to work together?" body={project.projectType === 'company' ? 'Let’s talk about my role, product contributions and the skills I can bring to your team.' : `I can walk through the decisions behind ${project.title}, including the ones I would change.`} />
    </>
  )
}

import type { Metadata } from 'next'
import { profile } from '@content/profile/profile'
import type { Project } from '@/types/content'

interface PageMetadata {
  title: string
  description: string
  path: string
  /** File name inside public/og, without extension. */
  image?: string
  article?: { publishedAt: string; updatedAt?: string; tags: string[] }
  noIndex?: boolean
}

export function pageMetadata({ title, description, path, image = 'home', article, noIndex }: PageMetadata): Metadata {
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: title }]
  return {
    title: { absolute: title },
    description,
    ...(noIndex && { robots: { index: false, follow: true, noimageindex: true, googleBot: { index: false, follow: true, noimageindex: true } } }),
    alternates: { canonical: path, types: { 'application/rss+xml': '/rss.xml' } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      locale: 'en_US',
      images,
      ...(article
        ? { type: 'article', publishedTime: article.publishedAt, modifiedTime: article.updatedAt ?? article.publishedAt, authors: [profile.name], tags: article.tags }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images: images.map(({ url }) => url) },
  }
}

export function projectPageMetadata(project: Pick<Project, 'projectType' | 'title' | 'metaDescription' | 'slug'>): Metadata {
  const company = project.projectType === 'company'
  return pageMetadata({
    title: company ? 'Client Project Contribution | Nilesh Patil' : `${project.title} Case Study | Nilesh Patil`,
    description: company ? 'A selected professional contribution by Nilesh Patil, describing his role, responsibilities and skills as part of a client delivery team.' : project.metaDescription,
    path: `/projects/${project.slug}/`,
    image: `project-${project.slug}`,
    noIndex: company,
  })
}

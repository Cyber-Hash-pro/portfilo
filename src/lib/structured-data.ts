import { profile } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { skillGroups } from '@content/profile/skills'
import { absoluteUrl, siteUrl } from './site'
import type { Article, Project } from '@/types/content'

const personId = `${siteUrl}/#person`
const context = 'https://schema.org'

export const personData = {
  '@type': 'Person',
  '@id': personId,
  name: profile.name,
  url: absoluteUrl('/'),
  email: `mailto:${profile.email}`,
  jobTitle: profile.title,
  worksFor: { '@type': 'Organization', name: profile.employer, url: 'https://creuto.com' },
  workLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Bhubaneswar', addressRegion: 'Odisha', addressCountry: 'IN' } },
  affiliation: { '@type': 'CollegeOrUniversity', name: profile.education.institution },
  address: { '@type': 'PostalAddress', addressLocality: 'Jalgaon', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  areaServed: [
    { '@type': 'City', name: 'Jalgaon' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Thane' },
    { '@type': 'City', name: 'Nashik' },
    { '@type': 'City', name: 'Nagpur' },
    { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'City', name: 'Bhubaneswar' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'New Delhi' },
    { '@type': 'City', name: 'Noida' },
    { '@type': 'City', name: 'Gurugram' },
    { '@type': 'City', name: 'Kolkata' },
    { '@type': 'City', name: 'Ahmedabad' },
    { '@type': 'City', name: 'Surat' },
    { '@type': 'City', name: 'Vadodara' },
    { '@type': 'City', name: 'Indore' },
    { '@type': 'City', name: 'Bhopal' },
    { '@type': 'City', name: 'Jaipur' },
    { '@type': 'City', name: 'Chandigarh' },
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'City', name: 'Kanpur' },
    { '@type': 'City', name: 'Patna' },
    { '@type': 'City', name: 'Kochi' },
    { '@type': 'City', name: 'Thiruvananthapuram' },
    { '@type': 'City', name: 'Coimbatore' },
    { '@type': 'City', name: 'Visakhapatnam' },
    { '@type': 'City', name: 'Cuttack' },
    { '@type': 'City', name: 'Ranchi' },
    { '@type': 'City', name: 'Raipur' },
    { '@type': 'City', name: 'Guwahati' },
    { '@type': 'City', name: 'Sydney' },
    { '@type': 'City', name: 'Melbourne' },
    { '@type': 'City', name: 'Brisbane' },
    { '@type': 'City', name: 'Wellington' },
    { '@type': 'City', name: 'Auckland' },
    { '@type': 'City', name: 'Da Nang' },
    { '@type': 'City', name: 'Ho Chi Minh City' },
    { '@type': 'City', name: 'Hanoi' },
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'City', name: 'Abu Dhabi' },
    { '@type': 'City', name: 'Riyadh' },
    { '@type': 'City', name: 'Doha' },
    { '@type': 'City', name: 'Singapore' },
    { '@type': 'City', name: 'Tokyo' },
    { '@type': 'City', name: 'Seoul' },
    { '@type': 'City', name: 'London' },
    { '@type': 'City', name: 'Manchester' },
    { '@type': 'City', name: 'Dublin' },
    { '@type': 'City', name: 'Berlin' },
    { '@type': 'City', name: 'Munich' },
    { '@type': 'City', name: 'Amsterdam' },
    { '@type': 'City', name: 'Paris' },
    { '@type': 'City', name: 'Zurich' },
    { '@type': 'City', name: 'Stockholm' },
    { '@type': 'City', name: 'San Francisco' },
    { '@type': 'City', name: 'New York' },
    { '@type': 'City', name: 'Seattle' },
    { '@type': 'City', name: 'Austin' },
    { '@type': 'City', name: 'Boston' },
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'City', name: 'Vancouver' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'Australia' },
    { '@type': 'Country', name: 'New Zealand' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Vietnam' },
    { '@type': 'Country', name: 'Singapore' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' },
    { '@type': 'Country', name: 'Germany' },
    'Remote',
  ],
  knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
  sameAs: [
    socialLinks.github.href,
    socialLinks.linkedin.href,
    socialLinks.instagram.href,
    ...(siteUrl !== 'https://portfilo-brown.vercel.app' ? ['https://portfilo-brown.vercel.app/'] : ['https://cyberhash.tech/']),
  ],
}

export const homeData = {
  '@context': context,
  '@graph': [
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: absoluteUrl('/'), name: profile.name, inLanguage: 'en', publisher: { '@id': personId } },
    personData,
  ],
}

export const profilePageData = {
  '@context': context,
  '@type': 'ProfilePage',
  url: absoluteUrl('/about/'),
  mainEntity: personData,
}

export const blogData = (articles: Article[]) => ({
  '@context': context,
  '@type': 'Blog',
  url: absoluteUrl('/blog/'),
  name: `${profile.name} on software engineering`,
  author: { '@id': personId, '@type': 'Person', name: profile.name },
  blogPost: articles.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    url: absoluteUrl(`/blog/${article.slug}/`),
    datePublished: article.publishedAt,
  })),
})

export const articleData = (article: Article) => ({
  '@context': context,
  '@type': 'BlogPosting',
  headline: article.title,
  description: article.description,
  image: absoluteUrl(`/og/blog-${article.slug}.png`),
  datePublished: article.publishedAt,
  dateModified: article.updatedAt ?? article.publishedAt,
  author: { '@type': 'Person', '@id': personId, name: article.author, url: absoluteUrl('/about/') },
  mainEntityOfPage: absoluteUrl(`/blog/${article.slug}/`),
  articleSection: article.category,
  keywords: article.tags.join(', '),
  inLanguage: 'en',
})

export const projectData = (project: Project) => ({
  '@context': context,
  '@type': project.sourceUrl ? 'SoftwareSourceCode' : 'CreativeWork',
  name: project.title,
  description: project.summary,
  url: absoluteUrl(`/projects/${project.slug}/`),
  image: absoluteUrl(`/og/project-${project.slug}.png`),
  keywords: project.technologies.join(', '),
  [project.projectType === 'company' ? 'contributor' : 'creator']: { '@type': 'Person', '@id': personId, name: profile.name },
  ...(project.sourceUrl && { codeRepository: project.sourceUrl }),
})

export const breadcrumbData = (items: { label: string; href: string }[]) => ({
  '@context': context,
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.href),
  })),
})

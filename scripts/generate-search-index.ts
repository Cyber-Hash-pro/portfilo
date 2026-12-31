import fs from 'node:fs'
import { profile } from '../content/profile/profile'
import { skillGroups } from '../content/profile/skills'
import { getArticles } from '../src/lib/blog'
import { experience, formatPeriod } from '../src/lib/experience'
import { getProjects } from '../src/lib/projects'
import type { SearchEntry } from '../src/lib/search'

const pages: [string, string, string][] = [
  ['Home', 'Overview of my work', '/'],
  ['About', 'Background, education and how I work', '/about/'],
  ['Experience', 'Roles, achievements and technologies', '/experience/'],
  ['Projects', 'All case studies', '/projects/'],
  ['Blog', 'Technical articles', '/blog/'],
  ['Contact', profile.email, '/contact/'],
  ['Resume', 'Preview and download the PDF', '/resume/'],
]

const projects = getProjects()
const entries: SearchEntry[] = [
  ...pages.map(([title, description, href]) => ({ type: 'Page' as const, title, description, href, keywords: '' })),
  ...projects.map((project) => ({
    type: 'Project' as const,
    title: project.title,
    description: project.tagline,
    href: `/projects/${project.slug}/`,
    keywords: [...project.technologies, ...project.categories, project.industry].join(' '),
  })),
  ...getArticles().map((article) => ({
    type: 'Article' as const,
    title: article.title,
    description: article.description,
    href: `/blog/${article.slug}/`,
    keywords: [article.category, ...article.tags].join(' '),
  })),
  ...experience.map((entry) => ({
    type: 'Experience' as const,
    title: entry.company,
    description: `${entry.role}, ${formatPeriod(entry.start, entry.end)}`,
    href: `/experience/#${entry.id}`,
    keywords: entry.technologies.join(' '),
  })),
  ...skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({
      type: 'Skill' as const,
      title: skill.name,
      description: skill.use,
      href: `/projects/?tech=${encodeURIComponent(skill.name)}`,
      keywords: group.name,
    })),
  ),
]

fs.writeFileSync('public/search-index.json', JSON.stringify(entries))
console.log(`Search index: ${entries.length} entries`)

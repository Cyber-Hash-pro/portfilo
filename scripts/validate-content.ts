/** Fails the build when content is broken. Runs before `next build`. */
import fs from 'node:fs'
import path from 'node:path'
import { skillGroups } from '../content/profile/skills'
import { capabilities } from '../content/profile/capabilities'
import { resume } from '../content/profile/profile'
import { readCollection } from '../src/lib/content'
import { experience } from '../src/lib/experience'
import { articleSchema, projectSchema } from '../src/types/content'

const errors: string[] = []
const check = (condition: unknown, message: string) => {
  if (!condition) errors.push(message)
}

const publicFile = (url: string) => path.join('public', url)
const articles = readCollection('blog', articleSchema)
const projects = readCollection('projects', projectSchema)

for (const [folder, collection] of [['blog', articles], ['projects', projects]] as const) {
  const seen = new Set<string>()
  for (const { file, data } of collection) {
    check(!seen.has(data.slug), `content/${folder}/${file}: duplicate slug "${data.slug}"`)
    seen.add(data.slug)
    check(file === `${data.slug}.mdx`, `content/${folder}/${file}: the file name should match the slug "${data.slug}"`)
  }
}

const published = {
  blog: new Set(articles.filter(({ data }) => !data.draft).map(({ data }) => data.slug)),
  projects: new Set(projects.filter(({ data }) => !data.draft).map(({ data }) => data.slug)),
}

const checkImage = (owner: string, image: string) => {
  const base = image.replace(/\.webp$/, '')
  for (const file of [image, `${base}-640.webp`, `${base}-1024.webp`, `${base}.avif`]) {
    check(fs.existsSync(publicFile(file)), `${owner}: missing image public${file}. Run "pnpm images".`)
  }
}

const checkBody = (owner: string, body: string) => {
  check(!/^# /m.test(body.replace(/```[\s\S]*?```/g, '')), `${owner}: use ## for the first heading, the title is already the page heading`)
  for (const [, section, slug] of body.matchAll(/\]\(\/(blog|projects)\/([a-z0-9-]+)\/?(?:#[^)]*)?\)/g)) {
    check(published[section as 'blog' | 'projects'].has(slug), `${owner}: links to /${section}/${slug}/, which is not published`)
  }
}

for (const { file, data, body } of articles) {
  checkImage(`content/blog/${file}`, data.coverImage)
  checkBody(`content/blog/${file}`, body)
}

for (const { file, data, body } of projects) {
  const owner = `content/projects/${file}`
  checkImage(owner, data.cover)
  checkBody(owner, body)
  if (data.projectType === 'company') {
    check(!/<Architecture\b/i.test(body), `${owner}: company projects must not embed architecture diagrams`)
    check(!/^```/m.test(body), `${owner}: company projects must not publish implementation code`)
  }
  for (const slug of data.relatedArticles) check(data.draft || published.blog.has(slug), `${owner}: related article "${slug}" is not published`)
  const nodes = new Set(data.architecture.nodes.map(({ id }) => id))
  check(nodes.size === data.architecture.nodes.length, `${owner}: architecture node ids must be unique`)
  for (const { from, to } of data.architecture.edges) {
    check(nodes.has(from) && nodes.has(to), `${owner}: architecture edge ${from} -> ${to} uses an unknown node`)
  }
}

for (const { slug, owner } of [
  ...skillGroups.flatMap((group) => group.skills.flatMap((skill) => skill.projects.map((slug) => ({ slug, owner: `skills.ts, ${skill.name}` })))),
  ...capabilities.map(({ project, title }) => ({ slug: project.slug, owner: `capabilities.ts, ${title}` })),
  ...experience.flatMap((entry) => entry.projects.map((slug) => ({ slug, owner: `experience.json, ${entry.id}` }))),
]) {
  check(published.projects.has(slug), `${owner}: unknown project "${slug}"`)
}

for (const skill of skillGroups.flatMap((group) => group.skills)) {
  for (const { data } of projects) {
    check(
      data.technologies.includes(skill.name) === skill.projects.includes(data.slug),
      `${skill.name}: skills.ts and content/projects/${data.slug}.mdx disagree about whether it was used`,
    )
  }
}

check(fs.existsSync(publicFile(resume.file)), `Missing resume public${resume.file}. Run "pnpm resume" or add your own PDF.`)

if (errors.length) {
  console.error(`Content has ${errors.length} problem(s):\n${errors.map((error) => `- ${error}`).join('\n')}`)
  process.exit(1)
}
console.log(`Content is valid: ${published.projects.size} projects, ${published.blog.size} articles`)

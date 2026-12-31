import fs from 'node:fs'
import { profile } from '../content/profile/profile'
import { getArticles } from '../src/lib/blog'
import { absoluteUrl } from '../src/lib/site'

const escape = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char] ?? char)

const rssDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString()
const articles = getArticles()

const items = articles.map((article) => {
  const url = absoluteUrl(`/blog/${article.slug}/`)
  return `    <item>
      <title>${escape(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(article.description)}</description>
      <category>${escape(article.category)}</category>
      <pubDate>${rssDate(article.publishedAt)}</pubDate>
    </item>`
})

fs.writeFileSync(
  'public/rss.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(profile.name)} on software engineering</title>
    <link>${absoluteUrl('/blog/')}</link>
    <description>Articles on backend systems, AI engineering and frontend performance.</description>
    <language>en</language>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`,
)
console.log(`RSS: ${articles.length} articles`)

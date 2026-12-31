/** Renders 1200x630 social images with real type, so no text is ever AI-generated. */
import fs from 'node:fs'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'
import { profile } from '../content/profile/profile'
import { getArticles } from '../src/lib/blog'
import { getProjects } from '../src/lib/projects'

const font = (file: string) => fs.readFileSync(path.join('node_modules/@fontsource', file))
const fonts = [
  { name: 'Bricolage', data: font('bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff'), weight: 600 as const },
  { name: 'Geist', data: font('geist/files/geist-latin-400-normal.woff'), weight: 400 as const },
]

interface Card {
  file: string
  title: string
  detail: string
  image: string
}

const el = (style: Record<string, unknown>, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } })

async function render({ file, title, detail, image }: Card) {
  const picture = await sharp(path.join('public', image)).resize(520, 630, { fit: 'cover' }).jpeg({ quality: 88 }).toBuffer()
  const size = title.length > 60 ? 50 : title.length > 34 ? 60 : 76
  const tree = el({ width: 1200, height: 630, background: '#090a0d', color: '#f5f5f2' }, [
    el({ width: 680, height: 630, flexDirection: 'column', justifyContent: 'space-between', padding: '56px 48px 52px 60px' }, [
      el({ fontFamily: 'Bricolage', fontSize: 30 }, profile.name),
      el({ fontFamily: 'Bricolage', fontSize: size, lineHeight: 1.06, letterSpacing: '-0.03em' }, title),
      el({ fontFamily: 'Geist', fontSize: 27, lineHeight: 1.35, color: '#a3a7af' }, detail),
    ]),
    el({ width: 520, height: 630 }, [
      { type: 'img', props: { src: `data:image/jpeg;base64,${picture.toString('base64')}`, width: 520, height: 630 } },
    ]),
    el({ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 10, background: '#ff7139' }),
  ])
  const svg = await satori(tree as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts })
  await sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toFile(`public/og/${file}.png`)
}

const stack = '/images/artwork/stack.webp'
const cards: Card[] = [
  { file: 'home', title: profile.headline, detail: `${profile.title} at Creuto Cloud`, image: stack },
  { file: 'about', title: 'About Nilesh', detail: 'Background, education and how I work', image: '/images/artwork/studio.webp' },
  { file: 'experience', title: 'Experience', detail: 'Backend systems at Creuto Cloud and independent products', image: stack },
  { file: 'projects', title: 'Projects and case studies', detail: 'Architecture, decisions and trade-offs', image: '/images/projects/mino.webp' },
  { file: 'blog', title: 'Notes on building software', detail: 'Backend systems, AI engineering and frontend performance', image: '/images/projects/cyberai.webp' },
  ...getProjects().map((project) => ({
    file: `project-${project.slug}`,
    title: project.projectType === 'company' ? 'Client Project Contribution' : project.title,
    detail: project.projectType === 'company' ? 'Selected engineering role and responsibilities' : project.tagline,
    image: project.cover,
  })),
  ...getArticles().map((article) => ({ file: `blog-${article.slug}`, title: article.title, detail: article.category, image: article.coverImage })),
]

fs.mkdirSync('public/og', { recursive: true })
await Promise.all(cards.map(render))
console.log(`Open Graph images: ${cards.length}`)

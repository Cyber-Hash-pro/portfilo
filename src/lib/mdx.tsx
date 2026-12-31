import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeShiki from '@shikijs/rehype'
import GithubSlugger from 'github-slugger'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import { CodeBlock } from '@/components/blog/CodeBlock'
import { Callout, Diagram, Flow, Video } from '@/components/blog/MdxBlocks'

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}

const baseComponents: MDXComponents = {
  Callout,
  Diagram,
  Flow,
  Video,
  pre: CodeBlock,
  a: ({ href = '', children, ...props }) =>
    href.startsWith('/') ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} {...props} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>
    ),
  table: (props) => (
    <div tabIndex={0} role="region" aria-label="Table" className="overflow-x-auto"><table {...props} /></div>
  ),
}

export async function renderMdx(source: string, components: MDXComponents = {}) {
  const { content } = await compileMDX({
    source,
    components: { ...baseComponents, ...components },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeShiki, { themes: { light: 'github-light-high-contrast', dark: 'vesper' }, defaultColor: false, addLanguageClass: true }],
        ],
      },
    },
  })
  return content
}

/** Mirrors rehype-slug so contents links always match the rendered ids. */
export function getHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger()
  return [...source.replace(/```[\s\S]*?```/g, '').matchAll(/^(#{2,3}) (.+)$/gm)].map(([, marks, raw]) => {
    const text = raw.replace(/[`*]/g, '').trim()
    return { id: slugger.slug(text), text, level: marks.length as 2 | 3 }
  })
}

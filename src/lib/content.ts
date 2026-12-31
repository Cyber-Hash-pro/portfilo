import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { z } from 'zod'

export const contentRoot = path.join(process.cwd(), 'content')

export interface ContentFile<T> {
  file: string
  data: T
  body: string
}

export function readCollection<S extends z.ZodType>(folder: string, schema: S): ContentFile<z.infer<S>>[] {
  const directory = path.join(contentRoot, folder)
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith('.mdx'))
    .sort()
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, file), 'utf8'))
      const parsed = schema.safeParse(data)
      if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => `  ${issue.path.join('.')}: ${issue.message}`)
        throw new Error(`Invalid frontmatter in content/${folder}/${file}\n${issues.join('\n')}`)
      }
      return { file, data: parsed.data, body: content }
    })
}

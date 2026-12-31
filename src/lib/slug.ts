import { slug } from 'github-slugger'

export const slugify = (value: string) => slug(value.replace(/[./]/g, ' ')).replace(/-+/g, '-')

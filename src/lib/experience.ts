import data from '@content/experience/experience.json'
import { experienceSchema } from '@/types/content'

export const experience = experienceSchema.array().parse(data)

export function formatPeriod(start: string, end: string | null): string {
  const format = (value: string) => {
    if (value.length === 4) return value
    return new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
  }
  return `${format(start)} – ${end ? format(end) : 'Present'}`
}

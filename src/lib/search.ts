export interface SearchEntry {
  type: 'Page' | 'Project' | 'Article' | 'Experience' | 'Skill'
  title: string
  description: string
  href: string
  keywords: string
}

const normalize = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, '')

/** Every word must match somewhere. Title matches rank above keyword matches. */
export function searchEntries(entries: SearchEntry[], query: string, limit = 12): SearchEntry[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return entries.filter((entry) => entry.type === 'Page')

  return entries
    .map((entry) => {
      const title = normalize(entry.title)
      const rest = normalize(`${entry.description} ${entry.keywords}`)
      let score = 0
      for (const word of words) {
        if (title.startsWith(word)) score += 6
        else if (title.includes(word)) score += 4
        else if (rest.includes(word)) score += 1
        else return { entry, score: 0 }
      }
      return { entry, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry)
}

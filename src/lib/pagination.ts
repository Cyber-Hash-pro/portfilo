export interface Page<T> {
  items: T[]
  page: number
  pageCount: number
  total: number
  from: number
  to: number
}

export function paginate<T>(items: T[], page: number, perPage: number): Page<T> {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage))
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), pageCount)
  const start = (current - 1) * perPage
  const visible = items.slice(start, start + perPage)
  return {
    items: visible,
    page: current,
    pageCount,
    total: items.length,
    from: items.length ? start + 1 : 0,
    to: start + visible.length,
  }
}

export const pageHref = (base: string, page: number) => (page <= 1 ? `${base}/` : `${base}/page/${page}/`)

/** Pages 2 and up. The first page lives at the collection URL. */
export const extraPages = (total: number, perPage: number) =>
  Array.from({ length: Math.max(0, Math.ceil(total / perPage) - 1) }, (_, index) => index + 2)

export function pageWindow(page: number, pageCount: number): (number | 'gap')[] {
  const visible = Array.from({ length: pageCount }, (_, index) => index + 1).filter(
    (n) => n === 1 || n === pageCount || Math.abs(n - page) <= 1,
  )
  return visible.flatMap((n, index) => {
    const gap = n - (visible[index - 1] ?? n)
    if (gap === 2) return [n - 1, n]
    return gap > 2 ? (['gap', n] as const) : [n]
  })
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cyberhash.tech').replace(/\/$/, '')

export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString()

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
] as const

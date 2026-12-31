import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { profile } from '@content/profile/profile'
import { BrandLoader } from '@/components/animations/BrandLoader'
import { Motion } from '@/components/animations/Motion'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { SmoothScroll } from '@/components/animations/SmoothScroll'
import { themeScript } from '@/hooks/useTheme'
import { siteUrl } from '@/lib/site'
import '@/styles/globals.css'

const bricolage = localFont({
  src: '../fonts/bricolage-grotesque-latin-opsz-normal.woff2',
  variable: '--font-bricolage',
  weight: '200 800',
  display: 'swap',
})
const geist = localFont({
  src: '../fonts/geist-latin-wght-normal.woff2',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
})
const geistMono = localFont({
  src: '../fonts/geist-mono-latin-wght-normal.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}, ${profile.title}`, template: `%s | ${profile.name}` },
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  manifest: '/site.webmanifest',
  icons: { icon: [{ url: '/icons/icon.svg', type: 'image/svg+xml' }], apple: '/icons/apple-touch-icon.png' },
  verification: { google: 'Xic-zil7RBOHbhkGi2Xe1Fsuxo01zxOv3To8JkkwrIM' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#090a0d' },
    { media: '(prefers-color-scheme: light)', color: '#f8f8f5' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt Index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs Full Portfolio Context" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" suppressHydrationWarning>
        <a href="#main" className="fixed left-4 top-3 z-[60] -translate-y-24 rounded-base bg-accent px-4 py-3 font-medium text-on-accent focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <BrandLoader />
        <SmoothScroll />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Motion />
      </body>
    </html>
  )
}

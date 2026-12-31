'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { Mark } from '@/components/ui/Icons'
import { useTheme } from '@/hooks/useTheme'
import { navigation } from '@/lib/site'

const CommandPalette = dynamic(() => import('@/components/navigation/CommandPalette'), { ssr: false })

const iconButton = 'inline-flex size-11 items-center justify-center rounded-base text-text-2 transition-colors duration-200 hover:bg-bg-2 hover:text-text'

const isCurrent = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''))

export function Header() {
  const pathname = usePathname()
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        menu.current?.close()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => desktop.matches && menu.current?.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  const themeButton = (
    <button type="button" onClick={toggle} className={iconButton} aria-label="Switch between dark and light theme">
      {theme === 'dark' ? <Sun aria-hidden size={20} /> : <Moon aria-hidden size={20} />}
    </button>
  )

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-line bg-bg/88 backdrop-blur-md' : 'border-transparent bg-bg',
      )}
    >
      <div className="shell flex h-(--header) items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 font-display text-[1.125rem] font-semibold tracking-tight">
          <Mark />
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigation.map(({ label, href }) => {
              const current = isCurrent(pathname, href)
              return (
                <li key={href}>
                  <Link href={href} aria-current={current ? 'page' : undefined} className={clsx('inline-flex min-h-11 items-center text-base', current ? 'text-text' : 'text-text-2 hover:text-text')}>
                    <span className="link-line py-1 [[aria-current=page]>&]:bg-size-[100%_2px] [[aria-current=page]>&]:text-text">{label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setSearchOpen(true)} className={iconButton} aria-label="Search the site" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl K)">
            <Search aria-hidden size={20} />
          </button>
          {themeButton}
          <a href={resume.file} target="_blank" rel="noopener" className="ml-2 hidden h-11 items-center rounded-base border border-line-strong px-4 font-medium transition-colors duration-200 hover:border-text hover:bg-bg-2 sm:inline-flex">
            Resume
          </a>
          <button type="button" onClick={() => menu.current?.showModal()} className={clsx(iconButton, 'text-text lg:hidden')} aria-label="Open menu" aria-haspopup="dialog">
            <Menu aria-hidden size={24} />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && menu.current?.close()}
        className="m-0 mb-0 ml-auto mt-auto w-full max-w-none rounded-t-xl border-t border-line bg-surface text-text backdrop:bg-black/60 sm:h-dvh sm:max-h-none sm:w-96 sm:rounded-none sm:border-l sm:border-t-0"
      >
        <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold">Menu</p>
            <button type="button" onClick={() => menu.current?.close()} className={clsx(iconButton, 'text-text')} aria-label="Close menu">
              <X aria-hidden size={24} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-1">
            <ul>
              {navigation.map(({ label, href }, index) => {
                const current = isCurrent(pathname, href)
                return (
                  <li key={href} className="menu-item border-b border-line" style={{ '--i': index } as React.CSSProperties}>
                    <Link
                      href={href}
                      onClick={() => menu.current?.close()}
                      aria-current={current ? 'page' : undefined}
                      className={clsx('flex min-h-13 items-center font-display text-2xl font-medium', current && 'text-accent')}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <a href={resume.file} target="_blank" rel="noopener" className="mt-5 flex min-h-13 items-center justify-center rounded-base bg-accent font-medium text-on-accent">
            Open resume
          </a>
        </div>
      </dialog>

      {searchOpen && <CommandPalette onClose={() => setSearchOpen(false)} />}
    </header>
  )
}

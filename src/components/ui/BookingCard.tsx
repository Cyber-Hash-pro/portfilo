import { CalendarDays, Clock3, ArrowUpRight } from 'lucide-react'
import { socialLinks } from '@content/profile/social-links'

export function BookingCard() {
  return (
    <aside className="group relative overflow-hidden rounded-base border border-line-strong bg-surface p-5 sm:p-7">
      <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_68%)] transition-transform duration-500 group-hover:scale-110" />
      <div className="relative">
        <div className="flex items-start justify-between gap-6">
          <div className="grid size-12 place-items-center rounded-base border border-line bg-bg text-accent shadow-[inset_0_-1px_0_var(--line)]">
            <CalendarDays aria-hidden size={23} strokeWidth={1.7} />
          </div>
          <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line px-3 text-sm text-text-2">
            <Clock3 aria-hidden size={14} />15 min
          </span>
        </div>
        <h2 className="mt-7 max-w-[12ch] font-display text-title font-semibold leading-tight">Book a 15-minute call</h2>
        <p className="mt-3 max-w-[34rem] text-text-2">Let’s talk about engineering opportunities, product development, or meaningful technical collaboration.</p>
        <a
          href={socialLinks.calendar.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-between rounded-base bg-accent px-5 font-medium text-on-accent transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent-2"
        >
          Schedule a call
          <ArrowUpRight aria-hidden size={19} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </aside>
  )
}

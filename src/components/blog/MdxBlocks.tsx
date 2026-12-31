import { Info } from 'lucide-react'

export function Callout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="rounded-base border border-line-strong bg-surface p-5">
      <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-text">
        <Info aria-hidden size={20} className="text-accent" />
        {title}
      </p>
      <div className="mt-2 text-[1.0625rem] leading-relaxed">{children}</div>
    </aside>
  )
}

/** A left-to-right process. `steps` is separated by "|". */
export function Flow({ steps, caption }: { steps: string; caption: string }) {
  const items = steps.split('|').map((step) => step.trim())
  return (
    <figure className="rounded-base bg-bg-2 p-5">
      <ol className="flex list-none flex-col gap-y-5 pl-0 sm:flex-row sm:gap-x-6">
        {items.map((step, index) => (
          <li key={step} className="relative mt-0! flex-1 rounded-base border border-line-strong bg-surface px-3 py-3 text-center text-[0.9375rem] font-medium leading-snug text-text sm:flex sm:items-center sm:justify-center">
            {step}
            {index < items.length - 1 && (
              <svg aria-hidden viewBox="0 0 20 10" className="absolute left-1/2 top-full h-2.5 w-5 -translate-x-1/2 translate-y-1/2 rotate-90 text-accent sm:left-full sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0.5 sm:rotate-0">
                <path d="M0 5h17M13 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-[0.9375rem] leading-relaxed text-text-2">{caption}</figcaption>
    </figure>
  )
}

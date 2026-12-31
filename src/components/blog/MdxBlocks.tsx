import { Info } from 'lucide-react'
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram'
import type { Architecture } from '@/types/content'

export function Diagram({
  title,
  nodes,
  edges,
}: {
  title: string
  nodes: string | Architecture['nodes']
  edges: string | Architecture['edges']
}) {
  const parsedNodes = typeof nodes === 'string' ? (JSON.parse(nodes) as Architecture['nodes']) : nodes
  const parsedEdges = typeof edges === 'string' ? (JSON.parse(edges) as Architecture['edges']) : edges
  return <ArchitectureDiagram architecture={{ nodes: parsedNodes, edges: parsedEdges }} title={title} />
}

/** Responsive 16:9 video frame supporting YouTube, Loom, Trupeer, Vimeo, or direct MP4 URLs. */
export function Video({ src, title = 'Walkthrough video', caption }: { src: string; title?: string; caption?: string }) {
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src)
  const embedSrc = src.includes('youtube.com/watch')
    ? src.replace('youtube.com/watch?v=', 'youtube.com/embed/').split('&')[0]
    : src.includes('youtu.be/')
      ? src.replace('youtu.be/', 'youtube.com/embed/').split('?')[0]
      : src.includes('loom.com/share/')
        ? src.replace('loom.com/share/', 'loom.com/embed/')
        : src

  return (
    <figure className="not-prose overflow-hidden rounded-base border border-line-strong bg-bg-2">
      <div className="aspect-video w-full bg-black">
        {isDirectVideo ? (
          <video controls preload="metadata" className="size-full object-cover" aria-label={title}>
            <source src={src} />
          </video>
        ) : (
          <iframe
            src={embedSrc}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full border-0"
          />
        )}
      </div>
      {caption && <figcaption className="border-t border-line px-4 py-3 text-sm text-text-2">{caption}</figcaption>}
    </figure>
  )
}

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

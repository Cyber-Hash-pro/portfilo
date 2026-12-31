'use client'

import { useId, useMemo, useState } from 'react'
import clsx from 'clsx'
import { layoutArchitecture } from '@/lib/architecture'
import type { Architecture } from '@/types/content'

const layerNames = { interface: 'Interface', services: 'Services', data: 'Data', infrastructure: 'Infrastructure' }

export function ArchitectureDiagram({ architecture, title }: { architecture: Architecture; title: string }) {
  const { nodes, edges } = architecture
  const layout = useMemo(() => layoutArchitecture(architecture), [architecture])
  const [selected, setSelected] = useState<string | null>(null)
  const marker = useId()

  const active = edges.filter(({ from, to }) => from === selected || to === selected)
  const connected = new Set(active.flatMap(({ from, to }) => [from, to]))
  const label = (id: string) => nodes.find((node) => node.id === id)?.label ?? id

  return (
    <figure className="not-prose rounded-base border border-line bg-surface p-4 sm:p-6">
      <div className="relative md:h-(--diagram)" style={{ '--diagram': `${layout.height}px` } as React.CSSProperties}>
        <svg aria-hidden viewBox={`0 0 100 ${layout.height}`} preserveAspectRatio="none" className="absolute inset-0 hidden size-full overflow-visible md:block">
          {layout.edges.map(({ from, to, path }) => {
            const on = from === selected || to === selected
            return (
              <path
                key={`${from}-${to}`}
                d={path}
                fill="none"
                vectorEffect="non-scaling-stroke"
                stroke={on ? 'var(--accent)' : 'var(--line-strong)'}
                strokeWidth={on ? 2.5 : 1.5}
                className={clsx('transition-[stroke,opacity] duration-300', selected && !on && 'opacity-35')}
              />
            )
          })}
        </svg>
        {layout.rows.map(({ layer, top, items }) => (
          <div key={layer} className="max-md:mb-5 max-md:last:mb-0">
            <p className="mb-2 text-sm text-text-2 md:absolute md:left-0 md:mb-0" style={{ top }}>{layerNames[layer]}</p>
            <div className="grid grid-cols-2 gap-2 md:contents">
              {items.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={node.id === selected}
                  aria-controls={marker}
                  onClick={() => setSelected(node.id === selected ? null : node.id)}
                  style={{ '--left': `${node.left}%`, '--top': `${node.top}px`, '--width': `${node.width}%` } as React.CSSProperties}
                  className={clsx(
                    'min-h-15 rounded-base border px-3 py-2 text-left transition-[border-color,background-color,opacity] duration-200 md:absolute md:left-(--left) md:top-(--top) md:h-17 md:w-(--width) md:overflow-hidden',
                    node.id === selected ? 'border-accent bg-accent text-on-accent' : 'bg-bg hover:border-text',
                    node.id !== selected && (connected.has(node.id) ? 'border-accent' : 'border-line-strong'),
                    selected && !connected.has(node.id) && node.id !== selected && 'opacity-55',
                  )}
                >
                  <span className="block text-[0.9375rem] font-semibold leading-tight">{node.label}</span>
                  <span className={clsx('mt-0.5 block text-[0.8125rem] leading-tight', node.id === selected ? 'text-on-accent' : 'text-text-2')}>{node.detail}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption id={marker} aria-live="polite" className="mt-5 border-t border-line pt-4 text-[0.9375rem]">
        {selected ? (
          <ul className="space-y-1">
            {active.map(({ from, to, via }) => (
              <li key={`${from}-${to}`}><span className="font-semibold">{label(from)}</span> to <span className="font-semibold">{label(to)}</span>: <span className="text-text-2">{via}</span></li>
            ))}
          </ul>
        ) : (
          <span className="text-text-2">{title} architecture. Select a part to see what it connects to.</span>
        )}
      </figcaption>
      <ul className="sr-only">
        {edges.map(({ from, to, via }) => <li key={`${from}-${to}`}>{label(from)} connects to {label(to)}: {via}</li>)}
      </ul>
    </figure>
  )
}

'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Cable, Layers, RotateCcw, X } from 'lucide-react'
import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'
import { Artwork } from '@/components/ui/Artwork'
import type { Project } from '@/types/content'
import {
  BACKEND_SERVICES,
  BUILDINGS,
  DATACENTER_NODES,
  FUNDAMENTAL_CONCEPTS,
  INTERFACE_TECHS,
  type BackendServiceNode,
  type BuildingId,
  type DataCenterNode,
  type FundamentalConcept,
  type InterfaceTech,
} from './cityData'

interface CityHUDProps {
  activeBuilding: BuildingId
  onSelectBuilding: (id: BuildingId) => void
  onResetCamera: () => void
  onClose: () => void
  selectedTech: InterfaceTech | null
  onSelectTech: (t: InterfaceTech | null) => void
  connectedServices: Record<string, boolean>
  selectedService: BackendServiceNode | null
  onToggleService: (s: BackendServiceNode) => void
  onSetAllServices: (connected: boolean) => void
  projects: Project[]
  selectedProject: Project | null
  onSelectProject: (p: Project | null) => void
  selectedDataNode: DataCenterNode | null
  onSelectDataNode: (n: DataCenterNode | null) => void
  selectedConcept: FundamentalConcept | null
  onSelectConcept: (c: FundamentalConcept | null) => void
}

export function CityHUD({
  activeBuilding,
  onSelectBuilding,
  onResetCamera,
  onClose,
  selectedTech,
  onSelectTech,
  connectedServices,
  selectedService,
  onToggleService,
  onSetAllServices,
  projects,
  selectedProject,
  onSelectProject,
  selectedDataNode,
  onSelectDataNode,
  selectedConcept,
  onSelectConcept,
}: CityHUDProps) {
  const currentMeta = BUILDINGS.find((b) => b.id === activeBuilding)
  const activeCount = Object.values(connectedServices).filter(Boolean).length

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="pointer-events-auto rounded-xl border border-white/12 bg-[#0b0d12]/88 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-[#ff7139] shadow-[0_0_12px_#ff7139]" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300">
              {currentMeta ? `${currentMeta.code} / ${currentMeta.shortName}` : 'Software Engineering City'}
            </p>
          </div>
          <h1 className="mt-0.5 font-display text-base font-semibold text-white sm:text-lg">
            {currentMeta ? currentMeta.name : `${profile.name} — Architecture Campus`}
          </h1>
          <p className="hidden max-w-md text-xs text-neutral-400 sm:block">
            {currentMeta
              ? currentMeta.description
              : 'Drag to orbit, scroll to zoom, or select any architectural building to inspect its systems.'}
          </p>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {activeBuilding !== 'campus' && (
            <button
              type="button"
              onClick={() => onSelectBuilding('campus')}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#ff7139]/60 bg-[#14171f]/90 px-3.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-[#ff7139] hover:bg-[#1b202b]"
            >
              <ArrowLeft size={14} className="text-[#ff7139]" />
              Campus Overview
            </button>
          )}
          <button
            type="button"
            onClick={onResetCamera}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0d12]/88 px-3 text-xs font-medium text-neutral-200 backdrop-blur-md transition hover:border-white/35 hover:text-white"
            title="Reset camera"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0d12]/88 px-3 text-xs font-medium text-neutral-200 backdrop-blur-md transition hover:border-white/35 hover:text-white"
            aria-label="Exit 3D City"
          >
            <X size={14} />
            <span>Exit 3D</span>
          </button>
        </div>
      </div>

      {/* Middle Contextual Inspector Drawer (Right side on desktop, bottom-above-dock on mobile) */}
      <div className="my-auto flex justify-end">
        {activeBuilding === 'identity' && (
          <aside className="pointer-events-auto w-full max-w-sm rounded-xl border border-white/15 bg-[#0c0f15]/92 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#ff7139]">01 / Identity</p>
                <h2 className="mt-1 font-display text-lg font-semibold text-white">{profile.name}</h2>
                <p className="text-xs text-neutral-400">
                  {profile.title} · {profile.currentRole} at {profile.employer}
                </p>
              </div>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-300">{profile.intro}</p>
            <p className="mt-2 text-xs text-neutral-400">
              {profile.education.degree} in {profile.education.field} — {profile.education.institution} ({profile.education.period}).
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Click the 3D monuments or use quick links:
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={socialLinks.linkedin.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:border-[#0a66c2]">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={socialLinks.github.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:border-white/40">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={`mailto:${profile.email}`} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:border-[#ff7139]">
                Email <ArrowUpRight size={13} />
              </a>
              <a href={resume.file} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:border-[#67c8e8]">
                Resume <ArrowUpRight size={13} />
              </a>
            </div>
          </aside>
        )}

        {activeBuilding === 'interface' && (
          <aside className="pointer-events-auto max-h-[60vh] w-full max-w-sm overflow-y-auto rounded-xl border border-white/15 bg-[#0c0f15]/92 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#67c8e8]">02 / Interface Foundation</p>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {INTERFACE_TECHS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTech(t)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    selectedTech?.id === t.id
                      ? 'border-[#67c8e8] bg-[#67c8e8]/15 text-white'
                      : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/30'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            {selectedTech ? (
              <div className="mt-3 border-t border-white/10 pt-3">
                <h3 className="font-display text-base font-semibold text-white">{selectedTech.name}</h3>
                <p className="font-mono text-[11px] text-[#67c8e8]">{selectedTech.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">{selectedTech.architectureNote}</p>
                <p className="mt-2 font-mono text-[10px] text-neutral-400">
                  Applied in: {selectedTech.usedIn.join(', ')}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">Select any 3D monolith or chip above to inspect its role in interface architecture.</p>
            )}
          </aside>
        )}

        {activeBuilding === 'services' && (
          <aside className="pointer-events-auto max-h-[62vh] w-full max-w-sm overflow-y-auto rounded-xl border border-white/15 bg-[#0c0f15]/92 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#ff7139]">
                03 / Services ({activeCount}/{BACKEND_SERVICES.length} Online)
              </p>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => onSetAllServices(true)}
                className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300 hover:bg-emerald-500/20"
              >
                Plug All In
              </button>
              <button
                type="button"
                onClick={() => onSetAllServices(false)}
                className="rounded border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 font-mono text-[10px] text-rose-300 hover:bg-rose-500/20"
              >
                Unplug All
              </button>
            </div>
            {selectedService && (
              <div className="mt-3 rounded-lg border border-white/12 bg-white/5 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-neutral-400">{selectedService.port} · {selectedService.category}</span>
                  <span className={`font-mono text-[10px] ${connectedServices[selectedService.id] ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {connectedServices[selectedService.id] ? 'CONNECTED' : 'DISCONNECTED'}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-sm font-semibold text-white">{selectedService.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">{selectedService.description}</p>
                <p className="mt-2 text-[11px] text-neutral-400">{selectedService.proof}</p>
                <button
                  type="button"
                  onClick={() => onToggleService(selectedService)}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[11px] text-white hover:bg-white/15"
                >
                  <Cable size={13} />
                  {connectedServices[selectedService.id] ? 'Unplug Cable' : 'Plug Cable In'}
                </button>
              </div>
            )}
            <div className="mt-3 grid grid-cols-1 gap-1.5">
              {BACKEND_SERVICES.map((svc) => {
                const on = Boolean(connectedServices[svc.id])
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onToggleService(svc)}
                    className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-xs transition ${
                      selectedService?.id === svc.id
                        ? 'border-[#ff7139] bg-[#ff7139]/10 text-white'
                        : 'border-white/10 bg-white/[0.03] text-neutral-300 hover:border-white/25'
                    }`}
                  >
                    <span className="truncate pr-2">{svc.name}</span>
                    <span className={`shrink-0 font-mono text-[10px] ${on ? 'text-emerald-400' : 'text-neutral-500'}`}>
                      {on ? '● ON' : '○ OFF'}
                    </span>
                  </button>
                )
              })}
            </div>
          </aside>
        )}

        {activeBuilding === 'projects' && (
          <aside className="pointer-events-auto max-h-[64vh] w-full max-w-md overflow-y-auto rounded-xl border border-white/15 bg-[#0c0f15]/94 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#b9c46a]">04 / Project Gallery</p>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {projects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => onSelectProject(p)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    selectedProject?.slug === p.slug
                      ? 'border-[#b9c46a] bg-[#b9c46a]/15 text-white'
                      : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/30'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
            {selectedProject ? (
              <div className="mt-3 space-y-2.5 border-t border-white/10 pt-3">
                {selectedProject.cover && (
                  <div className="h-32 w-full overflow-hidden rounded-lg border border-white/10">
                    <Artwork
                      src={selectedProject.cover}
                      alt={selectedProject.coverAlt}
                      sizes="360px"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{selectedProject.title}</h3>
                  <p className="text-xs text-neutral-400">{selectedProject.role} · {selectedProject.period}</p>
                </div>
                <p className="text-xs leading-relaxed text-neutral-300">{selectedProject.summary}</p>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">My Contribution</p>
                  <p className="text-xs text-neutral-300">{selectedProject.contribution}</p>
                </div>
                {selectedProject.capabilities.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">Key Capabilities</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-neutral-300">
                      {selectedProject.capabilities.map((cap) => (
                        <li key={cap}>{cap}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-wrap gap-1">
                  {selectedProject.technologies.slice(0, 10).map((tech) => (
                    <span key={tech} className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-neutral-300">
                      {tech}
                    </span>
                  ))}
                </div>
                {selectedProject.accessNote && (
                  <p className="text-[11px] italic text-neutral-400">{selectedProject.accessNote}</p>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href={`/projects/${selectedProject.slug}/`}
                    className="inline-flex items-center gap-1 rounded-md bg-[#b9c46a] px-3 py-1.5 text-xs font-medium text-[#141518]"
                  >
                    Full Case Study <ArrowUpRight size={13} />
                  </Link>
                  {selectedProject.sourceUrl && (
                    <a
                      href={selectedProject.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-white/20 px-3 py-1.5 text-xs text-white hover:border-white/40"
                    >
                      GitHub <ArrowUpRight size={13} />
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-white/20 px-3 py-1.5 text-xs text-white hover:border-white/40"
                    >
                      Live Demo <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">Select a project to explore its overview and my contribution.</p>
            )}
          </aside>
        )}

        {activeBuilding === 'datacenter' && (
          <aside className="pointer-events-auto max-h-[60vh] w-full max-w-sm overflow-y-auto rounded-xl border border-white/15 bg-[#0c0f15]/92 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#5fb8ae]">05 / Database & Data Center</p>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {DATACENTER_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onSelectDataNode(n)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    selectedDataNode?.id === n.id
                      ? 'border-[#5fb8ae] bg-[#5fb8ae]/15 text-white'
                      : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/30'
                  }`}
                >
                  {n.name}
                </button>
              ))}
            </div>
            {selectedDataNode ? (
              <div className="mt-3 border-t border-white/10 pt-3">
                <h3 className="font-display text-base font-semibold text-white">{selectedDataNode.name}</h3>
                <p className="font-mono text-[11px] text-[#5fb8ae]">{selectedDataNode.kind}</p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">{selectedDataNode.description}</p>
                <p className="mt-2 font-mono text-[10px] text-neutral-400">Production & Projects: {selectedDataNode.usedIn}</p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">Select any storage or messaging cluster to inspect its data-flow role.</p>
            )}
          </aside>
        )}

        {activeBuilding === 'fundamentals' && (
          <aside className="pointer-events-auto max-h-[60vh] w-full max-w-sm overflow-y-auto rounded-xl border border-white/15 bg-[#0c0f15]/92 p-4 text-sm text-neutral-200 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#ffac72]">06 / Engineering Fundamentals</p>
              <button type="button" onClick={() => onSelectBuilding('campus')} aria-label="Close panel" className="rounded p-1 text-neutral-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {FUNDAMENTAL_CONCEPTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectConcept(c)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    selectedConcept?.id === c.id
                      ? 'border-[#ffac72] bg-[#ffac72]/15 text-white'
                      : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/30'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            {selectedConcept ? (
              <div className="mt-3 border-t border-white/10 pt-3">
                <h3 className="font-display text-base font-semibold text-white">{selectedConcept.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">{selectedConcept.summary}</p>
                <p className="mt-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-2 font-mono text-[11px] text-[#ffac72]">
                  Mechanism: {selectedConcept.mechanism}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">Click any orbital node to trigger its architectural demonstration.</p>
            )}
          </aside>
        )}
      </div>

      {/* Bottom Building Navigation Dock */}
      <div className="pointer-events-auto mx-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-xl border border-white/12 bg-[#0b0d12]/88 p-1.5 backdrop-blur-md">
        <button
          type="button"
          onClick={() => onSelectBuilding('campus')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] transition ${
            activeBuilding === 'campus'
              ? 'bg-[#ff7139] font-semibold text-[#160702]'
              : 'text-neutral-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          <Layers size={13} />
          Campus
        </button>
        {BUILDINGS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => onSelectBuilding(b.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] transition ${
              activeBuilding === b.id
                ? 'bg-white/15 font-semibold text-white ring-1 ring-white/30'
                : 'text-neutral-300 hover:bg-white/8 hover:text-white'
            }`}
          >
            <span className="opacity-60">{b.code}</span>
            {b.shortName}
          </button>
        ))}
      </div>
    </div>
  )
}


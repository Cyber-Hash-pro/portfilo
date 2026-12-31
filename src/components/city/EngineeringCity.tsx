'use client'

import { Component, useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Canvas } from '@react-three/fiber'
import { Maximize2 } from 'lucide-react'
import type { Project } from '@/types/content'
import { canRenderScene } from '@/components/three/capability'
import { CameraRig } from './CameraRig'
import { CampusEnvironment } from './CampusEnvironment'
import { CityHUD } from './CityHUD'
import {
  BACKEND_SERVICES,
  DATACENTER_NODES,
  FUNDAMENTAL_CONCEPTS,
  INTERFACE_TECHS,
  type BackendServiceNode,
  type BuildingId,
  type DataCenterNode,
  type FundamentalConcept,
  type InterfaceTech,
} from './cityData'
import { DataCenterBuilding } from './buildings/DataCenterBuilding'
import { FundamentalsBuilding } from './buildings/FundamentalsBuilding'
import { IdentityBuilding } from './buildings/IdentityBuilding'
import { InterfaceBuilding } from './buildings/InterfaceBuilding'
import { ProjectsBuilding } from './buildings/ProjectsBuilding'
import { ServicesBuilding } from './buildings/ServicesBuilding'

class CityErrorBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

interface EngineeringCityProps {
  projects: Project[]
  variant?: 'preview' | 'fullscreen'
  open?: boolean
  onClose?: () => void
  onExpand?: () => void
  onReady?: () => void
  onLost?: () => void
}

const subscribeNoop = () => () => {}

export function EngineeringCity({
  projects,
  variant = 'fullscreen',
  open = true,
  onClose,
  onExpand,
  onReady,
  onLost,
}: EngineeringCityProps) {
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false)
  const [contextLost, setContextLost] = useState(false)
  const webglReady = mounted ? !contextLost && canRenderScene() : null
  const [activeBuilding, setActiveBuilding] = useState<BuildingId>('campus')
  const [resetSignal, setResetSignal] = useState(0)

  const [selectedTech, setSelectedTech] = useState<InterfaceTech | null>(INTERFACE_TECHS[0])
  const [connectedServices, setConnectedServices] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(BACKEND_SERVICES.map((s) => [s.id, true])),
  )
  const [selectedService, setSelectedService] = useState<BackendServiceNode | null>(BACKEND_SERVICES[0])
  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0] ?? null)
  const [selectedDataNode, setSelectedDataNode] = useState<DataCenterNode | null>(DATACENTER_NODES[0])
  const [selectedConcept, setSelectedConcept] = useState<FundamentalConcept | null>(FUNDAMENTAL_CONCEPTS[0])

  useEffect(() => {
    if (variant !== 'fullscreen' || !open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeBuilding !== 'campus') {
          setActiveBuilding('campus')
        } else {
          onClose?.()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [variant, open, activeBuilding, onClose])

  const handleToggleService = useCallback((service: BackendServiceNode) => {
    setSelectedService(service)
    setConnectedServices((prev) => ({ ...prev, [service.id]: !prev[service.id] }))
  }, [])

  const handleSetAllServices = useCallback((connected: boolean) => {
    setConnectedServices(Object.fromEntries(BACKEND_SERVICES.map((s) => [s.id, connected])))
  }, [])

  if (variant === 'preview') {
    if (webglReady === false) return null
    return (
      <div
        className="group relative size-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-[#07080b] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        onClick={() => onExpand?.()}
        role="button"
        tabIndex={0}
        aria-label="Open interactive 3D Software Engineering City"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onExpand?.()
          }
        }}
      >
        {webglReady === true && (
          <CityErrorBoundary
            onError={() => {
              setContextLost(true)
              onLost?.()
            }}
          >
            <Canvas
              shadows
              dpr={[1, 1.5]}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              camera={{ position: [0, 22, 32], fov: 44, near: 0.5, far: 140 }}
              onCreated={({ gl }) => {
                queueMicrotask(() => onReady?.())
                gl.domElement.addEventListener(
                  'webglcontextlost',
                  () => {
                    setContextLost(true)
                    onLost?.()
                  },
                  { once: true },
                )
              }}
            >
              <CampusEnvironment activeBuilding="campus" />
              <CameraRig activeBuilding="campus" resetSignal={0} />
              <IdentityBuilding active onSelect={() => onExpand?.()} />
              <InterfaceBuilding active selectedTechId={null} onSelectBuilding={() => onExpand?.()} onSelectTech={() => onExpand?.()} />
              <ServicesBuilding active connectedServices={connectedServices} selectedServiceId={null} onSelectBuilding={() => onExpand?.()} onToggleService={() => onExpand?.()} />
              <ProjectsBuilding active projects={projects} selectedSlug={null} onSelectBuilding={() => onExpand?.()} onSelectProject={() => onExpand?.()} />
              <DataCenterBuilding active selectedNodeId={null} onSelectBuilding={() => onExpand?.()} onSelectNode={() => onExpand?.()} />
              <FundamentalsBuilding active selectedConceptId={null} onSelectBuilding={() => onExpand?.()} onSelectConcept={() => onExpand?.()} />
            </Canvas>
          </CityErrorBoundary>
        )}

        {/* Subtle Iframe-like Overlay Header & Expand Prompt */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#07080b]/90 via-[#07080b]/50 to-transparent p-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#ff7139] shadow-[0_0_10px_#ff7139]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-200">
              3D Engineering City
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0d1016]/85 px-2.5 py-1 font-mono text-[10px] text-white transition group-hover:border-[#ff7139] group-hover:text-[#ff7139]">
            <Maximize2 size={11} />
            Expand
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080b]/90 via-[#07080b]/45 to-transparent p-3.5 text-center">
          <p className="font-mono text-[11px] text-neutral-300">
            Click to enter 6 interactive architecture zones
          </p>
        </div>
      </div>
    )
  }

  if (!mounted || !open || webglReady === false) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Software Engineering City"
      className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#07080b]"
    >
      {webglReady === true && (
        <CityErrorBoundary onError={() => setContextLost(true)}>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            camera={{ position: [0, 22, 32], fov: 42, near: 0.5, far: 140 }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener('webglcontextlost', () => setContextLost(true), { once: true })
            }}
          >
            <CampusEnvironment activeBuilding={activeBuilding} />
            <CameraRig activeBuilding={activeBuilding} resetSignal={resetSignal} />

            <IdentityBuilding active={activeBuilding === 'identity'} onSelect={setActiveBuilding} />

            <InterfaceBuilding
              active={activeBuilding === 'interface'}
              selectedTechId={selectedTech?.id ?? null}
              onSelectBuilding={setActiveBuilding}
              onSelectTech={setSelectedTech}
            />

            <ServicesBuilding
              active={activeBuilding === 'services'}
              connectedServices={connectedServices}
              selectedServiceId={selectedService?.id ?? null}
              onSelectBuilding={setActiveBuilding}
              onToggleService={handleToggleService}
            />

            <ProjectsBuilding
              active={activeBuilding === 'projects'}
              projects={projects}
              selectedSlug={selectedProject?.slug ?? null}
              onSelectBuilding={setActiveBuilding}
              onSelectProject={setSelectedProject}
            />

            <DataCenterBuilding
              active={activeBuilding === 'datacenter'}
              selectedNodeId={selectedDataNode?.id ?? null}
              onSelectBuilding={setActiveBuilding}
              onSelectNode={setSelectedDataNode}
            />

            <FundamentalsBuilding
              active={activeBuilding === 'fundamentals'}
              selectedConceptId={selectedConcept?.id ?? null}
              onSelectBuilding={setActiveBuilding}
              onSelectConcept={setSelectedConcept}
            />
          </Canvas>
        </CityErrorBoundary>
      )}

      <CityHUD
        activeBuilding={activeBuilding}
        onSelectBuilding={setActiveBuilding}
        onResetCamera={() => setResetSignal((n) => n + 1)}
        onClose={() => onClose?.()}
        selectedTech={selectedTech}
        onSelectTech={setSelectedTech}
        connectedServices={connectedServices}
        selectedService={selectedService}
        onToggleService={handleToggleService}
        onSetAllServices={handleSetAllServices}
        projects={projects}
        selectedProject={selectedProject}
        onSelectProject={setSelectedProject}
        selectedDataNode={selectedDataNode}
        onSelectDataNode={setSelectedDataNode}
        selectedConcept={selectedConcept}
        onSelectConcept={setSelectedConcept}
      />
    </div>,
    document.body,
  )
}

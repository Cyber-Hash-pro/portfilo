'use client'

import { useEffect, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Project } from '@/types/content'
import type { BuildingId } from '../cityData'

interface ProjectsBuildingProps {
  active: boolean
  projects: Project[]
  selectedSlug: string | null
  onSelectBuilding: (id: BuildingId) => void
  onSelectProject: (project: Project) => void
}

function ProjectExhibit({
  project,
  position,
  selected,
  onSelect,
}: {
  project: Project
  position: [number, number, number]
  selected: boolean
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const [coverTex, setCoverTex] = useState<THREE.Texture | null>(null)
  const exhibitRef = useRef<THREE.Group>(null)
  const accent = project.accent || '#b9c46a'

  useEffect(() => {
    if (!project.cover) return
    let disposed = false
    const loader = new THREE.TextureLoader()
    loader.load(
      project.cover,
      (tex) => {
        if (disposed) {
          tex.dispose()
          return
        }
        tex.colorSpace = THREE.SRGBColorSpace
        setCoverTex(tex)
      },
      undefined,
      () => {},
    )
    return () => {
      disposed = true
    }
  }, [project.cover])

  useFrame(({ clock }, delta) => {
    if (!exhibitRef.current) return
    const targetY = selected ? 0.56 : hovered ? 0.42 : 0.25 + Math.sin(clock.getElapsedTime() * 1.4 + position[0]) * 0.04
    exhibitRef.current.position.y = THREE.MathUtils.lerp(exhibitRef.current.position.y, targetY, 1 - Math.pow(0.01, delta))
    if (hovered || selected) {
      exhibitRef.current.rotation.y += delta * 0.9
    } else {
      exhibitRef.current.rotation.y = THREE.MathUtils.lerp(exhibitRef.current.rotation.y, 0, 1 - Math.pow(0.04, delta))
    }
  })

  return (
    <group position={position}>
      {/* Exhibit Pedestal */}
      <RoundedBox args={[1.38, 0.34, 1.15]} position={[0, 0.17, 0]} radius={0.04} castShadow receiveShadow>
        <meshStandardMaterial color="#151922" metalness={0.6} roughness={0.32} />
      </RoundedBox>
      <mesh position={[0, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.48, 0.55, 28]} />
        <meshBasicMaterial color={accent} />
      </mesh>

      {/* Framed Project Display with Real Cover Artwork */}
      <group
        ref={exhibitRef}
        position={[0, 0.25, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
      >
        <RoundedBox args={[1.24, 0.92, 0.14]} position={[0, 0.65, 0]} radius={0.04} castShadow>
          <meshStandardMaterial
            color="#11151d"
            emissive={accent}
            emissiveIntensity={selected ? 0.55 : hovered ? 0.35 : 0.1}
            metalness={0.55}
            roughness={0.25}
          />
        </RoundedBox>

        {coverTex && (
          <>
            <mesh position={[0, 0.65, 0.076]}>
              <planeGeometry args={[1.12, 0.8]} />
              <meshBasicMaterial map={coverTex} />
            </mesh>
            <mesh position={[0, 0.65, -0.076]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.12, 0.8]} />
              <meshBasicMaterial map={coverTex} />
            </mesh>
          </>
        )}

        {(hovered || selected) && (
          <Html center distanceFactor={13} position={[0, 1.48, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0d1016]/95 px-2.5 py-1 text-center shadow-lg">
              <p className="font-mono text-[11px] font-semibold text-white">{project.title}</p>
              <p className="text-[10px] text-neutral-300">{project.categories[0] ?? 'Architecture'}</p>
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}

export function ProjectsBuilding({
  active,
  projects,
  selectedSlug,
  onSelectBuilding,
  onSelectProject,
}: ProjectsBuildingProps) {
  const [hovered, setHovered] = useState(false)

  const positions: [number, number, number][] = projects.slice(0, 8).map((_, idx) => {
    const row = idx < 4 ? 0 : 1
    const col = idx % 4
    return [(col - 1.5) * 2.15, 0.35, row === 0 ? -1.45 : 1.45]
  })

  return (
    <group position={[-12, 0, 7]}>
      {/* Gallery Floor */}
      <RoundedBox
        args={[9.8, 0.38, 6.8]}
        position={[0, 0.19, 0]}
        radius={0.07}
        castShadow
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          if (!active) document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onClick={(e) => {
          if (!active) {
            e.stopPropagation()
            onSelectBuilding('projects')
          }
        }}
      >
        <meshStandardMaterial
          color="#13171f"
          emissive="#b9c46a"
          emissiveIntensity={hovered || active ? 0.12 : 0.03}
          metalness={0.55}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Architectural Skylight Frame */}
      <RoundedBox args={[9.2, 0.14, 6.2]} position={[0, 3.3, 0]} radius={0.05}>
        <meshPhysicalMaterial
          color="#1c222b"
          transparent
          opacity={0.68}
          roughness={0.12}
          emissive="#b9c46a"
          emissiveIntensity={0.06}
        />
      </RoundedBox>

      {projects.slice(0, 8).map((project, idx) => (
        <ProjectExhibit
          key={project.slug}
          project={project}
          position={positions[idx]}
          selected={selectedSlug === project.slug}
          onSelect={() => {
            if (!active) onSelectBuilding('projects')
            onSelectProject(project)
          }}
        />
      ))}

      {!active && (
        <Html center position={[0, 4.3, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelectBuilding('projects')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#b9c46a] hover:text-[#b9c46a]"
          >
            04 · PROJECTS GALLERY
          </button>
        </Html>
      )}
    </group>
  )
}

'use client'

import { useMemo, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { INTERFACE_TECHS, type BuildingId, type InterfaceTech } from '../cityData'
import { getLogoTexture, type BrandLogoId } from '../LogoTexture'

interface InterfaceBuildingProps {
  active: boolean
  selectedTechId: string | null
  onSelectBuilding: (id: BuildingId) => void
  onSelectTech: (tech: InterfaceTech) => void
}

function TechMonolith({
  tech,
  position,
  selected,
  onSelect,
}: {
  tech: InterfaceTech
  position: [number, number, number]
  selected: boolean
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const coreRef = useRef<THREE.Group>(null)
  const logoTex = useMemo(() => getLogoTexture(tech.id as BrandLogoId), [tech.id])

  useFrame(({ clock }, delta) => {
    if (!coreRef.current) return
    const targetY = selected ? 0.52 : hovered ? 0.38 : 0.16 + Math.sin(clock.getElapsedTime() * 1.6 + position[0]) * 0.04
    coreRef.current.position.y = THREE.MathUtils.lerp(coreRef.current.position.y, targetY, 1 - Math.pow(0.01, delta))
    if (hovered || selected) {
      coreRef.current.rotation.y += delta * 1.4
    } else {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, 0, 1 - Math.pow(0.05, delta))
    }
  })

  return (
    <group position={position}>
      {/* Pedestal */}
      <RoundedBox args={[0.95, 0.3, 0.95]} position={[0, 0.15, 0]} radius={0.04} castShadow receiveShadow>
        <meshStandardMaterial color="#181d26" metalness={0.55} roughness={0.35} />
      </RoundedBox>

      {/* Interactive Tech Sculpture */}
      <group
        ref={coreRef}
        position={[0, 0.45, 0]}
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
        <RoundedBox args={[0.88, 0.96, 0.16]} position={[0, 0.55, 0]} radius={0.06} castShadow>
          <meshStandardMaterial
            color="#11161e"
            emissive={tech.color}
            emissiveIntensity={selected ? 0.65 : hovered ? 0.42 : 0.14}
            metalness={0.5}
            roughness={0.25}
          />
        </RoundedBox>
        {logoTex && (
          <>
            <mesh position={[0, 0.55, 0.086]}>
              <planeGeometry args={[0.74, 0.74]} />
              <meshBasicMaterial map={logoTex} />
            </mesh>
            <mesh position={[0, 0.55, -0.086]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.74, 0.74]} />
              <meshBasicMaterial map={logoTex} />
            </mesh>
          </>
        )}

        {(hovered || selected) && (
          <Html center distanceFactor={12} position={[0, 1.35, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0d1016]/95 px-2.5 py-1 text-center shadow-lg">
              <p className="font-mono text-[11px] font-semibold text-white">{tech.name}</p>
              <p className="text-[10px] text-cyan-300">{tech.role}</p>
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}

export function InterfaceBuilding({
  active,
  selectedTechId,
  onSelectBuilding,
  onSelectTech,
}: InterfaceBuildingProps) {
  const [hovered, setHovered] = useState(false)

  const positions: [number, number, number][] = [
    [-3.0, 0.35, -1.2],
    [-1.0, 0.35, -1.2],
    [1.0, 0.35, -1.2],
    [3.0, 0.35, -1.2],
    [-2.0, 0.35, 1.3],
    [0.0, 0.35, 1.3],
    [2.0, 0.35, 1.3],
  ]

  return (
    <group position={[-12, 0, -5]}>
      {/* Base Platform */}
      <RoundedBox
        args={[8.6, 0.38, 6.2]}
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
            onSelectBuilding('interface')
          }
        }}
      >
        <meshStandardMaterial
          color="#131821"
          emissive="#67c8e8"
          emissiveIntensity={hovered || active ? 0.12 : 0.03}
          metalness={0.55}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Glass Canopy Roof */}
      <RoundedBox args={[8.2, 0.16, 5.8]} position={[0, 3.2, 0]} radius={0.05}>
        <meshPhysicalMaterial
          color="#1a2432"
          metalness={0.2}
          roughness={0.1}
          transparent
          opacity={0.78}
          emissive="#67c8e8"
          emissiveIntensity={0.08}
        />
      </RoundedBox>

      {/* Corner Pillars */}
      {[
        [-3.8, -2.6],
        [3.8, -2.6],
        [-3.8, 2.6],
        [3.8, 2.6],
      ].map(([px, pz]) => (
        <mesh key={`${px}-${pz}`} position={[px, 1.7, pz]} castShadow>
          <boxGeometry args={[0.18, 2.9, 0.18]} />
          <meshStandardMaterial color="#8fa0b5" metalness={0.8} roughness={0.22} />
        </mesh>
      ))}

      {/* 7 Interface Technology Monoliths */}
      {INTERFACE_TECHS.map((tech, idx) => (
        <TechMonolith
          key={tech.id}
          tech={tech}
          position={positions[idx]}
          selected={selectedTechId === tech.id}
          onSelect={() => {
            if (!active) onSelectBuilding('interface')
            onSelectTech(tech)
          }}
        />
      ))}

      {!active && (
        <Html center position={[0, 4.3, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelectBuilding('interface')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#67c8e8] hover:text-[#67c8e8]"
          >
            02 · INTERFACE FOUNDATION
          </button>
        </Html>
      )}
    </group>
  )
}


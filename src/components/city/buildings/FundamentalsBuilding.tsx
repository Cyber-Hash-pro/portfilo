'use client'

import { useMemo, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FUNDAMENTAL_CONCEPTS, type BuildingId, type FundamentalConcept } from '../cityData'

interface FundamentalsBuildingProps {
  active: boolean
  selectedConceptId: string | null
  onSelectBuilding: (id: BuildingId) => void
  onSelectConcept: (concept: FundamentalConcept) => void
}

function RadialSignal({
  end,
  color,
  active,
}: {
  end: [number, number, number]
  color: string
  active: boolean
}) {
  const pulseRef = useRef<THREE.Mesh>(null)

  const beamGeo = useMemo(() => {
    const curve = new THREE.LineCurve3(new THREE.Vector3(0, 1.55, 0), new THREE.Vector3(end[0], 1.15, end[2]))
    return new THREE.TubeGeometry(curve, 8, active ? 0.032 : 0.016, 6, false)
  }, [end, active])

  useFrame(({ clock }) => {
    if (!pulseRef.current) return
    const speed = active ? 1.4 : 0.45
    const t = (clock.getElapsedTime() * speed) % 1
    pulseRef.current.position.set(end[0] * t, 1.55 + (1.15 - 1.55) * t, end[2] * t)
  })

  return (
    <group>
      <mesh geometry={beamGeo}>
        <meshBasicMaterial color={active ? color : '#2b3648'} transparent opacity={active ? 0.95 : 0.5} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[active ? 0.085 : 0.045, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

function ConceptPillar({
  concept,
  position,
  selected,
  onSelect,
}: {
  concept: FundamentalConcept
  position: [number, number, number]
  selected: boolean
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const capRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    if (!capRef.current) return
    capRef.current.rotation.y += delta * (hovered || selected ? 1.8 : 0.6)
    const scale = selected ? 1.25 : hovered ? 1.14 : 1 + Math.sin(clock.getElapsedTime() * 2 + position[0]) * 0.04
    capRef.current.scale.setScalar(scale)
  })

  return (
    <group position={[position[0], 0.35, position[2]]}>
      {/* Sleek Titanium Pedestal */}
      <RoundedBox args={[0.72, 0.72, 0.72]} position={[0, 0.36, 0]} radius={0.05} castShadow>
        <meshStandardMaterial color="#181f2b" metalness={0.7} roughness={0.26} />
      </RoundedBox>

      {/* Holographic Octahedron Node */}
      <mesh
        ref={capRef}
        position={[0, 1.05, 0]}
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
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#101722"
          emissive={concept.color}
          emissiveIntensity={selected ? 1.1 : hovered ? 0.75 : 0.35}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {(hovered || selected) && (
        <Html center distanceFactor={13} position={[0, 1.65, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0b1018]/95 px-2.5 py-1 text-center shadow-lg">
            <p className="font-mono text-[11px] font-semibold text-white">{concept.name}</p>
          </div>
        </Html>
      )}
    </group>
  )
}

export function FundamentalsBuilding({
  active,
  selectedConceptId,
  onSelectBuilding,
  onSelectConcept,
}: FundamentalsBuildingProps) {
  const [hovered, setHovered] = useState(false)
  const coreWireRef = useRef<THREE.Mesh>(null)
  const coreRingRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (coreWireRef.current) {
      coreWireRef.current.rotation.y = t * 0.45
      coreWireRef.current.rotation.x = t * 0.2
    }
    if (coreRingRef.current) {
      coreRingRef.current.rotation.z = -t * 0.55
    }
  })

  const nodePositions: [number, number, number][] = FUNDAMENTAL_CONCEPTS.map((_, idx) => {
    const angle = (idx / FUNDAMENTAL_CONCEPTS.length) * Math.PI * 2
    const radius = 3.55
    return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius]
  })

  return (
    <group position={[0, 0, 14]}>
      {/* Slate Architectural Amphitheater Base */}
      <mesh
        position={[0, 0.18, 0]}
        receiveShadow
        castShadow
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
            onSelectBuilding('fundamentals')
          }
        }}
      >
        <cylinderGeometry args={[4.6, 4.9, 0.36, 48]} />
        <meshStandardMaterial
          color="#121822"
          emissive="#67c8e8"
          emissiveIntensity={hovered || active ? 0.12 : 0.03}
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Concentric Blueprint Ring */}
      <mesh position={[0, 0.37, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.45, 3.65, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>

      {/* Central Holographic Architecture Core */}
      <group position={[0, 1.55, 0]}>
        <mesh ref={coreWireRef}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial color="#67c8e8" wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.34, 16, 16]} />
          <meshStandardMaterial color="#ffac72" emissive="#ff7139" emissiveIntensity={1.1} />
        </mesh>
        <mesh ref={coreRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.08, 0.025, 10, 48]} />
          <meshBasicMaterial color="#ffac72" />
        </mesh>
      </group>

      {/* Radial Energy Conduits & 10 Principle Pillars */}
      {FUNDAMENTAL_CONCEPTS.map((concept, idx) => (
        <group key={concept.id}>
          <RadialSignal
            end={nodePositions[idx]}
            color={concept.color}
            active={selectedConceptId === concept.id}
          />
          <ConceptPillar
            concept={concept}
            position={nodePositions[idx]}
            selected={selectedConceptId === concept.id}
            onSelect={() => {
              if (!active) onSelectBuilding('fundamentals')
              onSelectConcept(concept)
            }}
          />
        </group>
      ))}

      {!active && (
        <Html center position={[0, 3.6, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelectBuilding('fundamentals')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#67c8e8] hover:text-[#67c8e8]"
          >
            06 · ENGINEERING FUNDAMENTALS
          </button>
        </Html>
      )}
    </group>
  )
}

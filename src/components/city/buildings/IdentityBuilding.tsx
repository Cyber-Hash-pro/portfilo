'use client'

import { useMemo, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SOCIAL_MONUMENTS, type BuildingId, type SocialMonument } from '../cityData'
import { getLogoTexture } from '../LogoTexture'

interface IdentityBuildingProps {
  active: boolean
  onSelect: (id: BuildingId) => void
}

function NextJsEmblem() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.35
  })
  return (
    <group ref={groupRef} position={[0, 5.35, 0]}>
      {/* Outer Titanium Ring */}
      <mesh>
        <torusGeometry args={[0.92, 0.06, 16, 48]} />
        <meshStandardMaterial color="#e8eaee" metalness={0.85} roughness={0.18} />
      </mesh>
      {/* Inner Dark Disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.08, 32]} />
        <meshStandardMaterial color="#101216" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* 3D Sculpted "N" Bars */}
      <mesh position={[-0.26, 0, 0.07]}>
        <boxGeometry args={[0.11, 0.72, 0.08]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0.26, 0, 0.07]}>
        <boxGeometry args={[0.11, 0.72, 0.08]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.07]} rotation={[0, 0, 0.62]}>
        <boxGeometry args={[0.1, 0.84, 0.08]} />
        <meshStandardMaterial color="#ffffff" emissive="#ff7139" emissiveIntensity={0.45} />
      </mesh>
    </group>
  )
}

function SocialMonumentNode({
  item,
  index,
}: {
  item: SocialMonument
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const floatRef = useRef<THREE.Group>(null)
  const logoTex = useMemo(() => getLogoTexture(item.id), [item.id])

  useFrame(({ clock }, delta) => {
    if (!floatRef.current) return
    const t = clock.getElapsedTime() + index * 1.4
    const targetY = hovered ? 0.55 : 0.25 + Math.sin(t * 1.8) * 0.08
    floatRef.current.position.y = THREE.MathUtils.lerp(floatRef.current.position.y, targetY, 1 - Math.pow(0.01, delta))
    floatRef.current.rotation.y += delta * (hovered ? 1.8 : 0.55)
    const targetScale = hovered ? 1.18 : 1
    floatRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 1 - Math.pow(0.01, delta))
  })

  const handleActivate = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = item.href
    }
  }

  return (
    <group position={item.position}>
      {/* Architectural Plinth */}
      <RoundedBox args={[1.15, 0.45, 1.15]} position={[0, -0.45, 0]} radius={0.05} castShadow receiveShadow>
        <meshStandardMaterial color="#181c23" metalness={0.55} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.49, 24]} />
        <meshBasicMaterial color={item.color} />
      </mesh>

      {/* Interactive 3D Medallion with Crisp Logo on Front & Back */}
      <group
        ref={floatRef}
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
        onClick={handleActivate}
      >
        <RoundedBox args={[0.88, 0.88, 0.16]} radius={0.1} castShadow>
          <meshStandardMaterial
            color="#151922"
            emissive={item.color}
            emissiveIntensity={hovered ? 0.55 : 0.16}
            metalness={0.65}
            roughness={0.22}
          />
        </RoundedBox>
        {logoTex && (
          <>
            <mesh position={[0, 0, 0.085]}>
              <planeGeometry args={[0.74, 0.74]} />
              <meshBasicMaterial map={logoTex} />
            </mesh>
            <mesh position={[0, 0, -0.085]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.74, 0.74]} />
              <meshBasicMaterial map={logoTex} />
            </mesh>
          </>
        )}
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.58, 0.025, 10, 36]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={hovered ? 1.0 : 0.45} />
        </mesh>

        {hovered && (
          <Html center distanceFactor={11} position={[0, 0.95, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0d1016]/95 px-2.5 py-1 text-center shadow-lg">
              <p className="font-mono text-[11px] font-semibold text-white">{item.label}</p>
              <p className="text-[10px] text-neutral-300">{item.sublabel}</p>
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}

export function IdentityBuilding({ active, onSelect }: IdentityBuildingProps) {
  const [hovered, setHovered] = useState(false)
  const orbitRingRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z = clock.getElapsedTime() * 0.22
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Main Base Foundation */}
      <RoundedBox
        args={[9.2, 0.45, 7.6]}
        position={[0, 0.22, 0]}
        radius={0.08}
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
            onSelect('identity')
          }
        }}
      >
        <meshStandardMaterial color="#151820" metalness={0.55} roughness={0.38} />
      </RoundedBox>

      {/* Tier 1 Architectural Deck */}
      <RoundedBox args={[5.4, 0.32, 4.4]} position={[0, 1.45, 0]} radius={0.06} castShadow receiveShadow>
        <meshStandardMaterial
          color="#1d222c"
          emissive="#ff7139"
          emissiveIntensity={hovered || active ? 0.14 : 0.04}
          metalness={0.65}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Tier 2 Cantilevered Deck */}
      <RoundedBox args={[4.2, 0.28, 3.4]} position={[0, 2.85, 0]} radius={0.06} castShadow receiveShadow>
        <meshStandardMaterial color="#232936" metalness={0.7} roughness={0.25} />
      </RoundedBox>

      {/* Glass Core Atrium */}
      <RoundedBox args={[3.1, 3.4, 2.4]} position={[0, 2.0, 0]} radius={0.08}>
        <meshPhysicalMaterial
          color="#141a24"
          metalness={0.15}
          roughness={0.12}
          transmission={0.35}
          transparent
          opacity={0.85}
          emissive="#ff7139"
          emissiveIntensity={active ? 0.18 : 0.07}
        />
      </RoundedBox>

      {/* Four Structural Titanium Columns */}
      {[
        [-2.3, -1.8],
        [2.3, -1.8],
        [-2.3, 1.8],
        [2.3, 1.8],
      ].map(([cx, cz]) => (
        <mesh key={`${cx}-${cz}`} position={[cx, 2.0, cz]} castShadow>
          <cylinderGeometry args={[0.11, 0.14, 3.6, 12]} />
          <meshStandardMaterial color="#8f97a3" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}

      {/* Rooftop Spire & 3D Next.js Emblem */}
      <mesh position={[0, 4.05, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.24, 1.4, 16]} />
        <meshStandardMaterial color="#9aa3af" metalness={0.85} roughness={0.22} />
      </mesh>
      <NextJsEmblem />

      {/* Floating Tech Orbit Ring */}
      <mesh ref={orbitRingRef} position={[0, 3.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.03, 12, 64]} />
        <meshStandardMaterial color="#ff7139" emissive="#ff7139" emissiveIntensity={0.6} />
      </mesh>

      {/* 4 Interactive 3D Social & Action Monuments */}
      {SOCIAL_MONUMENTS.map((item, idx) => (
        <SocialMonumentNode key={item.id} item={item} index={idx} />
      ))}

      {/* Building Label in Campus View */}
      {!active && (
        <Html center position={[0, 6.9, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelect('identity')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#ff7139] hover:text-[#ff7139]"
          >
            01 · IDENTITY SPIRE
          </button>
        </Html>
      )}
    </group>
  )
}


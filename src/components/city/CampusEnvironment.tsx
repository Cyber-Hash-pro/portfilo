'use client'

import { useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BUILDINGS, type BuildingId } from './cityData'

const PATH_TARGETS: [number, number, number][] = BUILDINGS.filter((b) => b.id !== 'identity').map((b) => b.position)

function DataPulse({ end, color, offset }: { end: [number, number, number]; color: string; offset: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = ((clock.getElapsedTime() * 0.28 + offset) % 1)
    ref.current.position.set(end[0] * t, 0.08, end[2] * t)
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.11, 10, 10]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

export function CampusEnvironment({ activeBuilding }: { activeBuilding: BuildingId }) {
  const lineGeometries = useMemo(() => {
    return PATH_TARGETS.map((pos) => {
      const curve = new THREE.LineCurve3(new THREE.Vector3(0, 0.04, 0), new THREE.Vector3(pos[0], 0.04, pos[2]))
      return new THREE.TubeGeometry(curve, 12, 0.045, 8, false)
    })
  }, [])

  return (
    <>
      <color attach="background" args={['#07080b']} />
      <fog attach="fog" args={['#07080b', 28, 72]} />

      <ambientLight intensity={0.42} />
      <directionalLight
        position={[18, 28, 16]}
        intensity={1.75}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={2}
        shadow-camera-far={70}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        color="#f5f5f2"
      />
      <directionalLight position={[-16, 12, -14]} intensity={0.65} color="#67c8e8" />
      <pointLight position={[0, 7, 0]} intensity={12} distance={22} decay={2} color="#ff7139" />

      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#14171d']} />
        <Lightformer intensity={3.2} position={[0, 10, -6]} scale={[16, 4, 1]} color="#ffffff" />
        <Lightformer intensity={2.2} position={[12, 4, 8]} scale={[8, 2, 1]} color="#ff9a5f" />
        <Lightformer intensity={2.0} position={[-12, 4, -8]} scale={[8, 2, 1]} color="#67c8e8" />
      </Environment>

      {/* Architectural Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 2]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#0b0d12" roughness={0.85} metalness={0.18} />
      </mesh>

      {/* Subtle Campus Grid */}
      <gridHelper args={[90, 45, '#252a34', '#151820']} position={[0, 0.005, 2]} />

      {/* Central Plaza Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[5.4, 5.65, 64]} />
        <meshBasicMaterial color={activeBuilding === 'campus' || activeBuilding === 'identity' ? '#ff7139' : '#353c48'} />
      </mesh>

      {/* Fiber Conduits & Moving Data Pulses */}
      {lineGeometries.map((geo, idx) => {
        const b = BUILDINGS[idx + 1]
        const isHighlighted = activeBuilding === b.id || activeBuilding === 'campus'
        return (
          <group key={b.id}>
            <mesh geometry={geo}>
              <meshStandardMaterial
                color="#1c212b"
                emissive={b.accent}
                emissiveIntensity={isHighlighted ? 0.55 : 0.15}
                roughness={0.3}
                metalness={0.6}
              />
            </mesh>
            <DataPulse end={b.position} color={b.accent} offset={idx * 0.19} />
          </group>
        )
      })}
    </>
  )
}


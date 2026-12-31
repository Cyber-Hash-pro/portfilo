'use client'

import { useMemo, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BACKEND_SERVICES, type BackendServiceNode, type BuildingId } from '../cityData'

interface ServicesBuildingProps {
  active: boolean
  connectedServices: Record<string, boolean>
  selectedServiceId: string | null
  onSelectBuilding: (id: BuildingId) => void
  onToggleService: (service: BackendServiceNode) => void
}

function ServerRackModule({
  service,
  position,
  connected,
  selected,
  onToggle,
}: {
  service: BackendServiceNode
  position: [number, number, number]
  connected: boolean
  selected: boolean
  onToggle: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const plugRef = useRef<THREE.Group>(null)
  const ledRef = useRef<THREE.MeshStandardMaterial>(null)

  const cableGeometry = useMemo(() => {
    const start = new THREE.Vector3(0, 0.35, 0.95)
    const mid1 = new THREE.Vector3(0, 0.12, 1.35)
    const mid2 = new THREE.Vector3(0, 0.06, 1.85)
    const end = new THREE.Vector3(0, 0.06, 2.35)
    const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end])
    return new THREE.TubeGeometry(curve, 18, 0.038, 8, false)
  }, [])

  useFrame(({ clock }, delta) => {
    if (plugRef.current) {
      // Plugged: z = 0 (flush in port); Unplugged: z = 0.42 (pulled out)
      const targetZ = connected ? 0 : 0.42
      const targetY = connected ? 0 : -0.14
      plugRef.current.position.z = THREE.MathUtils.lerp(plugRef.current.position.z, targetZ, 1 - Math.pow(0.005, delta))
      plugRef.current.position.y = THREE.MathUtils.lerp(plugRef.current.position.y, targetY, 1 - Math.pow(0.005, delta))
    }
    if (ledRef.current) {
      const pulse = connected ? 0.8 + Math.sin(clock.getElapsedTime() * 4 + position[0]) * 0.35 : 0.04
      ledRef.current.emissiveIntensity = pulse
    }
  })

  return (
    <group position={position}>
      {/* Server Rack Chassis */}
      <RoundedBox
        args={[1.15, 2.25, 0.9]}
        position={[0, 1.15, 0]}
        radius={0.04}
        castShadow
        receiveShadow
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
          onToggle()
        }}
      >
        <meshStandardMaterial
          color={selected ? '#1f2633' : '#141820'}
          metalness={0.65}
          roughness={0.32}
        />
      </RoundedBox>

      {/* Rack Blade Horizontal Slots */}
      {[0.65, 1.05, 1.45, 1.85].map((yPos) => (
        <mesh key={yPos} position={[0, yPos, 0.46]}>
          <boxGeometry args={[0.92, 0.14, 0.02]} />
          <meshStandardMaterial
            color="#0b0d12"
            emissive={connected ? service.color : '#22262f'}
            emissiveIntensity={connected ? 0.45 : 0.05}
          />
        </mesh>
      ))}

      {/* Power & Activity Indicator Strip */}
      <mesh position={[0.42, 1.25, 0.47]}>
        <boxGeometry args={[0.06, 1.65, 0.02]} />
        <meshStandardMaterial
          ref={ledRef}
          color={connected ? service.color : '#2c313b'}
          emissive={connected ? service.color : '#000000'}
          emissiveIntensity={connected ? 1 : 0}
        />
      </mesh>

      {/* Physical Connection Port Socket */}
      <mesh position={[0, 0.35, 0.48]}>
        <boxGeometry args={[0.26, 0.22, 0.08]} />
        <meshStandardMaterial color="#8f97a3" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Animated Plug & Cable Assembly */}
      <group
        ref={plugRef}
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
          onToggle()
        }}
      >
        {/* Plug Connector Head */}
        <mesh position={[0, 0.35, 0.62]}>
          <boxGeometry args={[0.18, 0.16, 0.26]} />
          <meshStandardMaterial
            color={connected ? service.color : '#474f5e'}
            emissive={connected ? service.color : '#000000'}
            emissiveIntensity={connected ? 0.6 : 0}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        {/* Curved Patch Cable */}
        <mesh geometry={cableGeometry}>
          <meshStandardMaterial
            color={connected ? '#222834' : '#161920'}
            emissive={connected ? service.color : '#000000'}
            emissiveIntensity={connected ? 0.5 : 0}
            roughness={0.4}
          />
        </mesh>
      </group>

      {(hovered || selected) && (
        <Html center distanceFactor={12} position={[0, 2.75, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0d1016]/95 px-2.5 py-1 text-center shadow-lg">
            <p className="font-mono text-[11px] font-semibold text-white">{service.name}</p>
            <p className={`font-mono text-[10px] ${connected ? 'text-emerald-400' : 'text-rose-400'}`}>
              {connected ? '● PLUGGED IN (Click to unplug)' : '○ DISCONNECTED (Click to plug in)'}
            </p>
          </div>
        </Html>
      )}
    </group>
  )
}

export function ServicesBuilding({
  active,
  connectedServices,
  selectedServiceId,
  onSelectBuilding,
  onToggleService,
}: ServicesBuildingProps) {
  const [hovered, setHovered] = useState(false)

  // 2 rows of 5 server racks facing outward
  const rackPositions: [number, number, number][] = BACKEND_SERVICES.map((_, idx) => {
    const row = idx < 5 ? 0 : 1
    const col = idx % 5
    return [(col - 2) * 1.55, 0.35, row === 0 ? -1.4 : 1.35]
  })

  return (
    <group position={[12, 0, -5]}>
      {/* Server Room Floor Deck */}
      <RoundedBox
        args={[9.2, 0.38, 7.6]}
        position={[0, 0.19, 0.5]}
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
            onSelectBuilding('services')
          }
        }}
      >
        <meshStandardMaterial
          color="#13161d"
          emissive="#ff7139"
          emissiveIntensity={hovered || active ? 0.12 : 0.03}
          metalness={0.6}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Overhead Cable Tray Frame */}
      <RoundedBox args={[8.6, 0.12, 6.2]} position={[0, 3.25, 0.2]} radius={0.03}>
        <meshStandardMaterial color="#1f2530" metalness={0.7} roughness={0.3} />
      </RoundedBox>

      {/* 10 Interactive Server Racks with Plug-in/Plug-out Cables */}
      {BACKEND_SERVICES.map((service, idx) => (
        <ServerRackModule
          key={service.id}
          service={service}
          position={rackPositions[idx]}
          connected={Boolean(connectedServices[service.id])}
          selected={selectedServiceId === service.id}
          onToggle={() => {
            if (!active) onSelectBuilding('services')
            onToggleService(service)
          }}
        />
      ))}

      {!active && (
        <Html center position={[0, 4.3, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelectBuilding('services')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#ff7139] hover:text-[#ff7139]"
          >
            03 · SERVICES SERVER ROOM
          </button>
        </Html>
      )}
    </group>
  )
}


'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, MeshPhysicalMaterial, MeshStandardMaterial, type Group, type Mesh } from 'three'
import { createGeometry, PLATE, traces, type Trace } from './geometry'

const REST_GAP = 0.74
const OPEN_GAP = 1.12
const MAX_TILT = MathUtils.degToRad(7)
const BASE_YAW = Math.PI / 4 + 0.1
const CORNER = PLATE / 2 - 0.17
const corners: [number, number][] = [[CORNER, CORNER], [CORNER, -CORNER], [-CORNER, CORNER], [-CORNER, -CORNER]]

/** Height of each layer in units of the gap, top to bottom. */
const levels = [1.5, 0.5, -0.5, -1.5]

const pulseRoutes: { level: number; y: number; trace: Trace }[] = [
  { level: 0, y: 0.066, trace: traces.interface[0] },
  { level: 1, y: 0.074, trace: traces.services[0] },
  { level: 1, y: 0.074, trace: traces.services[1] },
  { level: 2, y: 0.074, trace: traces.data[2] },
  { level: 2, y: 0.074, trace: traces.data[1] },
  { level: 3, y: 0.194, trace: traces.infrastructure[0] },
  { level: 3, y: 0.194, trace: traces.infrastructure[1] },
]

function createMaterials() {
  return {
    glass: new MeshPhysicalMaterial({ color: '#d7e0e7', transparent: true, opacity: 0.24, roughness: 0.08, metalness: 0.08, transmission: 0.18, thickness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, depthWrite: false }),
    panel: new MeshPhysicalMaterial({ color: '#f1f2ef', transparent: true, opacity: 0.78, roughness: 0.18, metalness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.08 }),
    aluminium: new MeshStandardMaterial({ color: '#bec5cd', metalness: 0.92, roughness: 0.28 }),
    graphite: new MeshStandardMaterial({ color: '#515760', metalness: 0.82, roughness: 0.32 }),
    base: new MeshStandardMaterial({ color: '#3a3f48', metalness: 0.8, roughness: 0.46 }),
    steel: new MeshStandardMaterial({ color: '#d7dade', metalness: 1, roughness: 0.2 }),
    light: new MeshStandardMaterial({ color: '#8a2c0c', emissive: '#ff5a1c', emissiveIntensity: 0.8, roughness: 0.6, toneMapped: false }),
    pulse: new MeshStandardMaterial({ color: '#ffd9bf', emissive: '#ffb98f', emissiveIntensity: 2.4, toneMapped: false }),
  }
}

interface SculptureProps {
  open: boolean
  activeLayer: number | null
  onReady: () => void
}

export function Sculpture({ open, activeLayer, onReady }: SculptureProps) {
  const invalidate = useThree((state) => state.invalidate)
  const geometry = useMemo(() => createGeometry(), [])
  const materials = useMemo(() => createMaterials(), [])

  const root = useRef<Group>(null)
  const layers = useRef<(Group | null)[]>([])
  const cores = useRef<(Mesh | null)[]>([])
  const rods = useRef<(Mesh | null)[]>([])
  const pulses = useRef<(Mesh | null)[]>([])

  const motion = useRef({ assembled: 0, gap: OPEN_GAP * 1.12, yaw: -0.22, pitch: 0, glow: 0.8, x: 0, y: 0, hover: 0, scroll: 0, time: 0, activeUntil: 3.2, activeLayer: -1 })

  useEffect(
    () => () => {
      for (const item of Object.values(geometry)) item.dispose()
      for (const item of Object.values(materials)) item.dispose()
    },
    [geometry, materials],
  )

  useEffect(() => {
    motion.current.activeUntil = motion.current.time + 4
    motion.current.activeLayer = activeLayer ?? -1
    motion.current.hover = activeLayer === null ? 0 : 1
    invalidate()
  }, [open, activeLayer, invalidate])

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || window.scrollY > window.innerHeight) return
      motion.current.x = (event.clientX / window.innerWidth) * 2 - 1
      motion.current.y = (event.clientY / window.innerHeight) * 2 - 1
      invalidate()
    }
    const onLeave = () => {
      motion.current.x = 0
      motion.current.y = 0
      invalidate()
    }
    const onScroll = () => {
      motion.current.scroll = Math.min(1, window.scrollY / window.innerHeight)
      invalidate()
    }
    onScroll()
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [invalidate])

  useFrame((_, rawDelta) => {
    const group = root.current
    if (!group) return
    const delta = Math.min(rawDelta, 1 / 30)
    const m = motion.current
    m.time += delta

    const target = {
      gap: open ? OPEN_GAP : REST_GAP + m.hover * 0.07 + m.scroll * 0.2,
      yaw: m.x * MAX_TILT + m.scroll * 0.35,
      pitch: m.y * MAX_TILT * 0.6 + m.scroll * 0.12,
      glow: 0.8 + m.hover * 0.35 + (open ? 0.25 : 0),
    }
    let moving = m.time < m.activeUntil
    for (const key of ['gap', 'yaw', 'pitch', 'glow'] as const) {
      m[key] = MathUtils.damp(m[key], target[key], 4.2, delta)
      if (Math.abs(m[key] - target[key]) > 0.0008) moving = true
    }

    group.rotation.set(m.pitch, BASE_YAW + m.yaw, 0)
    levels.forEach((level, index) => {
      const selected = m.activeLayer === index
      const offset = selected ? 0.22 : m.activeLayer >= 0 ? -0.025 : 0
      layers.current[index]?.position.setY(level * m.gap + offset)
    })
    cores.current.forEach((core, index) => {
      if (!core) return
      core.position.y = (1 - index) * m.gap
      core.scale.y = (m.gap - 0.1) / 0.44
    })
    for (const rod of rods.current) rod?.scale.setY(m.gap * 3 + 0.36)
    materials.light.emissiveIntensity = m.glow

    pulseRoutes.forEach(({ level, y, trace }, index) => {
      const pulse = pulses.current[index]
      if (!pulse) return
      const progress = (m.time * 0.55 + index * 0.23) % 1
      const strength = Math.sin(progress * Math.PI) * Math.min(1, Math.max(0, m.activeUntil - m.time))
      pulse.position.set(
        MathUtils.lerp(trace.from[0], trace.to[0], progress),
        levels[level] * m.gap + y,
        MathUtils.lerp(trace.from[1], trace.to[1], progress),
      )
      pulse.scale.setScalar(Math.max(0.001, strength))
    })

    if (m.assembled === 0) {
      m.assembled = 1
      onReady()
    }
    if (moving) invalidate()
  })

  const hover = (value: number) => () => {
    motion.current.hover = value
    if (value) motion.current.activeUntil = motion.current.time + 2.5
    invalidate()
  }

  return (
    <group ref={root} onPointerEnter={hover(1)} onPointerLeave={hover(0)}>
      <group ref={(node) => { layers.current[3] = node }}>
        <mesh geometry={geometry.basePlate} material={materials.base} />
        <mesh geometry={geometry.fins} material={materials.graphite} />
        <mesh geometry={geometry.infrastructureTraces} material={materials.light} />
        <mesh geometry={geometry.collar} material={materials.steel} position-y={0.19} />
      </group>
      <group ref={(node) => { layers.current[2] = node }}>
        <mesh geometry={geometry.thinPlate} material={materials.graphite} />
        <mesh geometry={geometry.stores} material={materials.steel} />
        <mesh geometry={geometry.dataTraces} material={materials.light} />
        <mesh geometry={geometry.collar} material={materials.steel} position-y={0.06} />
      </group>
      <group ref={(node) => { layers.current[1] = node }}>
        <mesh geometry={geometry.thinPlate} material={materials.aluminium} />
        <mesh geometry={geometry.modules} material={materials.graphite} />
        <mesh geometry={geometry.servicesTraces} material={materials.light} />
        <mesh geometry={geometry.collar} material={materials.steel} position-y={0.06} />
      </group>
      {[0, 1, 2].map((index) => (
        <mesh key={index} ref={(node) => { cores.current[index] = node }} geometry={geometry.core} material={materials.light} />
      ))}
      {corners.map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh ref={(node) => { rods.current[index] = node }} geometry={geometry.rod} material={materials.steel} />
        </group>
      ))}
      {pulseRoutes.map((_, index) => (
        <mesh key={index} ref={(node) => { pulses.current[index] = node }} geometry={geometry.pulse} material={materials.pulse} />
      ))}
      <group ref={(node) => { layers.current[0] = node }}>
        <mesh geometry={geometry.glassPlate} material={materials.glass} renderOrder={2} />
        <mesh geometry={geometry.panels} material={materials.panel} renderOrder={3} />
        <mesh geometry={geometry.interfaceTraces} material={materials.light} />
        {corners.map(([x, z]) => (
          <mesh key={`${x}${z}`} geometry={geometry.cap} material={materials.steel} position={[x, 0.07, z]} />
        ))}
      </group>
    </group>
  )
}

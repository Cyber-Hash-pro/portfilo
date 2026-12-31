'use client'

import { useMemo, useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { DATACENTER_NODES, type BuildingId, type DataCenterNode } from '../cityData'
import { getLogoTexture, type BrandLogoId } from '../LogoTexture'

interface DataCenterBuildingProps {
  active: boolean
  selectedNodeId: string | null
  onSelectBuilding: (id: BuildingId) => void
  onSelectNode: (node: DataCenterNode) => void
}

function DataCluster({
  node,
  position,
  selected,
  onSelect,
}: {
  node: DataCenterNode
  position: [number, number, number]
  selected: boolean
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const particleRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const logoTex = useMemo(() => getLogoTexture(node.id as BrandLogoId), [node.id])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (particleRef.current) {
      particleRef.current.position.y = 0.5 + ((t * 0.9 + position[0]) % 1.4)
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * (hovered || selected ? 1.8 : 0.5)
    }
  })

  return (
    <group
      position={position}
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
      {/* Storage Vault Base */}
      <RoundedBox args={[1.35, 0.25, 1.35]} position={[0, 0.12, 0]} radius={0.04} castShadow>
        <meshStandardMaterial color="#161b24" metalness={0.6} roughness={0.3} />
      </RoundedBox>

      {/* Distinct Geometry per Cluster Type */}
      {(node.clusterType === 'document' || node.clusterType === 'relational') && (
        <group position={[0, 1.05, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.45, 0.45, 1.55, 20]} />
            <meshStandardMaterial
              color="#141a22"
              emissive={node.color}
              emissiveIntensity={selected ? 0.65 : hovered ? 0.42 : 0.15}
              metalness={0.55}
              roughness={0.28}
            />
          </mesh>
          <mesh ref={ringRef} position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.54, 0.03, 10, 32]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}

      {(node.clusterType === 'cache' || node.clusterType === 'analytics') && (
        <group position={[0, 1.1, 0]}>
          <RoundedBox args={[0.92, 1.65, 0.92]} radius={0.06} castShadow>
            <meshStandardMaterial
              color="#151b24"
              emissive={node.color}
              emissiveIntensity={selected ? 0.65 : hovered ? 0.45 : 0.16}
              metalness={0.55}
              roughness={0.25}
            />
          </RoundedBox>
          <mesh ref={ringRef} position={[0, 0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.58, 0.03, 10, 32]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.85} />
          </mesh>
        </group>
      )}

      {(node.clusterType === 'broker' || node.clusterType === 'queue') && (
        <group position={[0, 1.0, 0]}>
          {[0, 0.45, 0.9].map((yOff) => (
            <RoundedBox key={yOff} args={[0.98, 0.28, 0.98]} position={[0, yOff - 0.35, 0]} radius={0.04} castShadow>
              <meshStandardMaterial
                color="#181d27"
                emissive={node.color}
                emissiveIntensity={selected ? 0.65 : hovered ? 0.42 : 0.18}
                metalness={0.5}
                roughness={0.3}
              />
            </RoundedBox>
          ))}
        </group>
      )}

      {(node.clusterType === 'container' || node.clusterType === 'cloud') && (
        <group position={[0, 1.05, 0]}>
          <mesh castShadow>
            <octahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial
              color="#18202c"
              emissive={node.color}
              emissiveIntensity={selected ? 0.7 : hovered ? 0.48 : 0.18}
              metalness={0.65}
              roughness={0.22}
            />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.74, 0.025, 10, 36]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.75} />
          </mesh>
        </group>
      )}

      {/* Rising Data Particle */}
      <mesh ref={particleRef} position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshBasicMaterial color={node.color} />
      </mesh>

      {/* Crisp Brand Logo Plate on Front */}
      {logoTex && (
        <mesh position={[0, 1.05, 0.56]}>
          <planeGeometry args={[0.68, 0.68]} />
          <meshBasicMaterial map={logoTex} />
        </mesh>
      )}

      {(hovered || selected) && (
        <Html center distanceFactor={13} position={[0, 2.5, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/20 bg-[#0d1016]/95 px-2.5 py-1 text-center shadow-lg">
            <p className="font-mono text-[11px] font-semibold text-white">{node.name}</p>
            <p className="text-[10px] text-teal-300">{node.kind}</p>
          </div>
        </Html>
      )}
    </group>
  )
}

export function DataCenterBuilding({
  active,
  selectedNodeId,
  onSelectBuilding,
  onSelectNode,
}: DataCenterBuildingProps) {
  const [hovered, setHovered] = useState(false)

  const positions: [number, number, number][] = DATACENTER_NODES.map((_, idx) => {
    const row = idx < 4 ? 0 : 1
    const col = idx % 4
    return [(col - 1.5) * 2.1, 0.35, row === 0 ? -1.45 : 1.45]
  })

  return (
    <group position={[12, 0, 7]}>
      {/* Data Center Floor */}
      <RoundedBox
        args={[9.6, 0.38, 6.8]}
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
            onSelectBuilding('datacenter')
          }
        }}
      >
        <meshStandardMaterial
          color="#12171e"
          emissive="#5fb8ae"
          emissiveIntensity={hovered || active ? 0.12 : 0.03}
          metalness={0.6}
          roughness={0.35}
        />
      </RoundedBox>

      {/* 8 Storage & Infrastructure Clusters */}
      {DATACENTER_NODES.map((node, idx) => (
        <DataCluster
          key={node.id}
          node={node}
          position={positions[idx]}
          selected={selectedNodeId === node.id}
          onSelect={() => {
            if (!active) onSelectBuilding('datacenter')
            onSelectNode(node)
          }}
        />
      ))}

      {!active && (
        <Html center position={[0, 4.1, 0]} distanceFactor={24}>
          <button
            type="button"
            onClick={() => onSelectBuilding('datacenter')}
            className="whitespace-nowrap rounded-full border border-white/15 bg-[#0c0e13]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-white transition hover:border-[#5fb8ae] hover:text-[#5fb8ae]"
          >
            05 · DATABASE & DATA CENTER
          </button>
        </Html>
      )}
    </group>
  )
}


'use client'

import { useEffect, useRef, useState } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Sculpture } from './Sculpture'

interface HeroSceneProps {
  open: boolean
  activeLayer: number | null
  onReady: () => void
  onLost: () => void
}

export default function HeroScene({ open, activeLayer, onReady, onLost }: HeroSceneProps) {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (container.current) observer.observe(container.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={container} className="absolute inset-0">
      <Canvas
        aria-hidden
        flat={false}
        frameloop={visible ? 'demand' : 'never'}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 5.6, 11.4], fov: 27, near: 1, far: 40 }}
        onCreated={({ gl, camera }) => {
          camera.lookAt(0, 0, 0)
          gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })
        }}
        style={{ touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 7, 5]} intensity={1.6} />
        <directionalLight position={[-6, 2, -3]} intensity={0.9} color="#ffac72" />
        <pointLight position={[0, 0, 0]} intensity={6} distance={4.5} decay={2} color="#ff7139" />
        <Environment resolution={128} frames={1}>
          <color attach="background" args={['#4a4f57']} />
          <Lightformer intensity={4.5} position={[0, 6, -3]} target={[0, 0, 0]} scale={[10, 4, 1]} />
          <Lightformer intensity={3} position={[6, 1.5, 3]} target={[0, 0, 0]} scale={[7, 1.6, 1]} />
          <Lightformer intensity={2.2} position={[-6, 0.5, 2]} target={[0, 0, 0]} scale={[7, 2.4, 1]} color="#dfe6ee" />
          <Lightformer intensity={1.6} position={[-3, -3, 5]} target={[0, 0, 0]} scale={[6, 0.7, 1]} color="#ff9a5f" />
        </Environment>
        <Sculpture open={open} activeLayer={activeLayer} onReady={onReady} />
      </Canvas>
    </div>
  )
}

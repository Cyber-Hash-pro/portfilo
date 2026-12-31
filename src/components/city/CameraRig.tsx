'use client'

import { useEffect, useRef, type ComponentRef } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { BUILDINGS, CAMPUS_CAMERA, type BuildingId } from './cityData'

interface CameraRigProps {
  activeBuilding: BuildingId
  resetSignal: number
}

export function CameraRig({ activeBuilding, resetSignal }: CameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null)
  const { camera } = useThree()

  const desiredPos = useRef(new THREE.Vector3(...CAMPUS_CAMERA.position))
  const desiredTarget = useRef(new THREE.Vector3(...CAMPUS_CAMERA.target))
  const transitioning = useRef(true)

  useEffect(() => {
    if (activeBuilding === 'campus') {
      desiredPos.current.set(...CAMPUS_CAMERA.position)
      desiredTarget.current.set(...CAMPUS_CAMERA.target)
    } else {
      const meta = BUILDINGS.find((b) => b.id === activeBuilding)
      if (meta) {
        desiredPos.current.set(...meta.cameraPos)
        desiredTarget.current.set(...meta.cameraTarget)
      }
    }
    transitioning.current = true
  }, [activeBuilding, resetSignal])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls) return

    if (transitioning.current) {
      const factor = 1 - Math.pow(0.0012, delta)
      camera.position.lerp(desiredPos.current, factor)
      controls.target.lerp(desiredTarget.current, factor)
      controls.update()

      if (
        camera.position.distanceTo(desiredPos.current) < 0.06 &&
        controls.target.distanceTo(desiredTarget.current) < 0.06
      ) {
        transitioning.current = false
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.65}
      zoomSpeed={0.85}
      panSpeed={0.6}
      minDistance={5.5}
      maxDistance={52}
      maxPolarAngle={Math.PI / 2 - 0.06}
      minPolarAngle={0.18}
      onStart={() => {
        transitioning.current = false
      }}
    />
  )
}


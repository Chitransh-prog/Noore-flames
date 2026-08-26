'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FlameProps {
  position?: [number, number, number]
  scale?: number
}

export default function Flame({ position = [0, 0, 0], scale = 1 }: FlameProps) {
  const flameMesh = useRef<THREE.Mesh>(null)
  const innerMesh = useRef<THREE.Mesh>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    // Subtle procedural flicker for candle flame
    const flicker = Math.sin(t * 12) * 0.08 + Math.cos(t * 19) * 0.05 + Math.sin(t * 27) * 0.03

    if (flameMesh.current) {
      flameMesh.current.scale.x = (1 + flicker * 0.3) * scale
      flameMesh.current.scale.y = (1 + Math.sin(t * 15) * 0.15) * scale
      flameMesh.current.scale.z = (1 + flicker * 0.3) * scale
      flameMesh.current.rotation.y = t * 0.5
      flameMesh.current.rotation.z = Math.sin(t * 8) * 0.05
    }

    if (innerMesh.current) {
      innerMesh.current.scale.set(
        (0.5 + flicker * 0.1) * scale,
        (0.6 + Math.sin(t * 18) * 0.1) * scale,
        (0.5 + flicker * 0.1) * scale
      )
    }

    if (lightRef.current) {
      lightRef.current.intensity = 2.5 + flicker * 1.2
    }
  })

  return (
    <group position={position}>
      {/* Outer warm flame tear-drop */}
      <mesh ref={flameMesh} position={[0, 0.25, 0]}>
        <coneGeometry args={[0.08, 0.32, 16]} />
        <meshBasicMaterial
          color="#FF9E2C"
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner bright yellow core */}
      <mesh ref={innerMesh} position={[0, 0.18, 0]}>
        <coneGeometry args={[0.05, 0.22, 16]} />
        <meshBasicMaterial
          color="#FFF4A3"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Dynamic warm light cast on nearby glass & candle wax */}
      <pointLight
        ref={lightRef}
        color="#FFA33C"
        intensity={2.8}
        distance={4.5}
        decay={2}
      />
    </group>
  )
}

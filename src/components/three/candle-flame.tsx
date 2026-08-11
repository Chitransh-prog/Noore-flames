'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function CandleFlame({ position = [0, 0, 0] as [number, number, number] }) {
  const flame = useRef<THREE.Mesh>(null)
  const light = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const flicker = 1 + Math.sin(t * 12) * 0.06 + Math.sin(t * 27) * 0.03
    if (flame.current) {
      flame.current.scale.set(1, flicker, 1)
      flame.current.position.x = Math.sin(t * 3) * 0.008
    }
    if (light.current) light.current.intensity = 2.4 * flicker
  })

  return (
    <group position={position}>
      <mesh ref={flame} position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.055, 24, 24]} />
        <meshBasicMaterial color="#FFB347" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshBasicMaterial color="#E3C767" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <pointLight ref={light} color="#FFB347" distance={4} decay={2} position={[0, 0.2, 0]} />
    </group>
  )
}

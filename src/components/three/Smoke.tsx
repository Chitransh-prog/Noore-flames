'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SmokeProps {
  position?: [number, number, number]
  count?: number
}

export default function Smoke({ position = [0, 0.4, 0], count = 25 }: SmokeProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const [positions, scales, speeds, opacities] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sca = new Float32Array(count)
    const spe = new Float32Array(count)
    const opa = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.25
      pos[i * 3 + 1] = Math.random() * 1.5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.25

      sca[i] = 0.15 + Math.random() * 0.25
      spe[i] = 0.12 + Math.random() * 0.18
      opa[i] = 0.08 + Math.random() * 0.14
    }

    return [pos, sca, spe, opa]
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const posAttr = pointsRef.current.geometry.attributes.position

    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i)
      y += speeds[i] * delta * 0.6
      let x = posAttr.getX(i) + Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.002
      let z = posAttr.getZ(i) + Math.cos(state.clock.elapsedTime * 1.2 + i) * 0.002

      if (y > 2.2) {
        y = 0
        x = (Math.random() - 0.5) * 0.15
        z = (Math.random() - 0.5) * 0.15
      }

      posAttr.setXYZ(i, x, y, z)
    }

    posAttr.needsUpdate = true
  })

  return (
    <group position={position}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.35}
          color="#D8C8B0"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

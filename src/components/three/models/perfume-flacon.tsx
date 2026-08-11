'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

export default function PerfumeFlacon({
  accent = '#C9A227',
  tier = 'high',
  autoRotate = true,
}: {
  accent?: string
  tier?: Tier
  autoRotate?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const seg = tier === 'high' ? 64 : 32

  const profile = useMemo(() => {
    const pts: [number, number][] = [
      [0.0, -1.0], [0.62, -1.0], [0.68, -0.92], [0.7, -0.2],
      [0.7, 0.55], [0.62, 0.72], [0.3, 0.8], [0.22, 0.85], [0.0, 0.85],
    ]
    return pts.map(([x, y]) => new THREE.Vector2(x, y))
  }, [])

  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += Math.min(delta, 0.1) * 0.25
  })

  return (
    <group ref={group} position={[0, -0.1, 0]}>
      <mesh>
        <latheGeometry args={[profile, seg]} />
        {tier === 'high' ? (
          <MeshTransmissionMaterial
            thickness={0.85}
            roughness={0.06}
            transmission={1}
            ior={1.52}
            chromaticAberration={0.045}
            distortion={0.15}
            distortionScale={0.3}
            temporalDistortion={0.05}
            attenuationDistance={1.4}
            attenuationColor={accent}
            color="#ffffff"
            samples={6}
            resolution={512}
          />
        ) : (
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.92}
            thickness={0.6}
            roughness={0.12}
            ior={1.5}
            envMapIntensity={1.4}
          />
        )}
      </mesh>

      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.6, 0.55, 1.35, seg / 2]} />
        <meshPhysicalMaterial color={accent} transmission={0.72} roughness={0.24} ior={1.36} thickness={0.6} />
      </mesh>

      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.14, seg / 2]} />
        <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.22} />
      </mesh>

      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.42, 6]} />
        <meshStandardMaterial color="#1a1713" metalness={0.65} roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.705, 0.012, 10, tier === 'high' ? 80 : 40]} />
        <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  )
}

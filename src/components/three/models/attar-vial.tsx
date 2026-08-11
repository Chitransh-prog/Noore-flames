'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

/**
 * Traditional attar vial — tall faceted glass, gold screw cap with the
 * dabber rod suspended inside, heavy dark oil that never quite fills it.
 */
export default function AttarVial({
  accent = '#6B3A12',
  tier = 'high',
  autoRotate = true,
}: {
  accent?: string
  tier?: Tier
  autoRotate?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const oil = useRef<THREE.Mesh>(null)
  const facets = tier === 'high' ? 12 : 8

  // slim tapered body
  const profile = useMemo(() => {
    const pts: [number, number][] = [
      [0.0, -0.95], [0.33, -0.95], [0.36, -0.88],
      [0.36, 0.35], [0.33, 0.48], [0.18, 0.58],
      [0.16, 0.72], [0.0, 0.72],
    ]
    return pts.map(([x, y]) => new THREE.Vector2(x, y))
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.3
    // oil sloshes very slightly — it's viscous, so keep it subtle
    if (oil.current) {
      const t = state.clock.elapsedTime
      oil.current.rotation.z = Math.sin(t * 0.7) * 0.012
    }
  })

  return (
    <group ref={group}>
      {/* faceted glass body */}
      <mesh>
        <latheGeometry args={[profile, facets]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.95}
          thickness={0.55}
          roughness={tier === 'high' ? 0.05 : 0.12}
          ior={1.51}
          envMapIntensity={1.6}
          flatShading
          attenuationColor={accent}
          attenuationDistance={2.2}
        />
      </mesh>

      {/* oil — filled to about two-thirds */}
      <mesh ref={oil} position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.31, 0.28, 0.98, facets]} />
        <meshPhysicalMaterial
          color={accent}
          transmission={0.55}
          roughness={0.35}
          ior={1.47}
          thickness={0.9}
          attenuationColor={accent}
          attenuationDistance={0.5}
        />
      </mesh>

      {/* gold neck collar */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.175, 0.175, 0.1, facets * 2]} />
        <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.24} />
      </mesh>

      {/* cap */}
      <group position={[0, 0.83, 0]}>
        <mesh>
          <cylinderGeometry args={[0.2, 0.2, 0.32, facets * 2]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.18} />
        </mesh>
        {/* finial */}
        <mesh position={[0, 0.22, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#E3C767" metalness={1} roughness={0.14} />
        </mesh>
        {/* dabber rod hanging into the oil */}
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.85, 6]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.3} />
        </mesh>
      </group>

      {/* filigree rings */}
      {[0.5, -0.72].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.355, 0.009, 8, tier === 'high' ? 48 : 24]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

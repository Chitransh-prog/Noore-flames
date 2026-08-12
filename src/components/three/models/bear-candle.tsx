'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

/**
 * Sculptural bear candle. Built from spheres so the silhouette stays soft
 * and wax-like; the subsurface look comes from high transmission + high
 * roughness, which is what real soy wax does to light.
 */
export default function BearCandle({
  color = '#F2E7D2',
  tier = 'high',
  lit = true,
  autoRotate = true,
}: {
  color?: string
  tier?: Tier
  lit?: boolean
  autoRotate?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const flame = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)
  const seg = tier === 'high' ? 32 : 16

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.25

    if (lit) {
      const flicker = 1 + Math.sin(t * 12) * 0.08 + Math.sin(t * 26.7) * 0.04
      if (flame.current) {
        flame.current.scale.set(1, flicker, 1)
        flame.current.position.x = Math.sin(t * 3.4) * 0.006
      }
      if (light.current) light.current.intensity = 1.9 * flicker
    }
  })

  // shared wax material props
  const wax = {
    color,
    roughness: 0.62,
    transmission: tier === 'high' ? 0.42 : 0.2,
    thickness: 0.85,
    ior: 1.44,
    clearcoat: 0.15,
    clearcoatRoughness: 0.6,
  }

  return (
    <group ref={group} position={[0, -0.55, 0]} scale={1.15}>
      {/* haunches / seated base */}
      <mesh position={[0, 0.22, 0]} scale={[1, 0.78, 0.92]}>
        <sphereGeometry args={[0.52, seg, seg]} />
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* belly */}
      <mesh position={[0, 0.66, 0.05]} scale={[0.88, 0.95, 0.85]}>
        <sphereGeometry args={[0.42, seg, seg]} />
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* head */}
      <mesh position={[0, 1.18, 0.02]}>
        <sphereGeometry args={[0.34, seg, seg]} />
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* ears */}
      {[-0.24, 0.24].map((x) => (
        <mesh key={x} position={[x, 1.42, -0.02]} scale={[1, 1, 0.6]}>
          <sphereGeometry args={[0.115, seg / 2, seg / 2]} />
          <meshPhysicalMaterial {...wax} />
        </mesh>
      ))}

      {/* snout */}
      <mesh position={[0, 1.08, 0.28]} scale={[1.15, 0.85, 0.9]}>
        <sphereGeometry args={[0.14, seg / 2, seg / 2]} />
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* arms */}
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.72, 0.16]} rotation={[0, 0, x > 0 ? -0.5 : 0.5]} scale={[1, 1.35, 1]}>
          <sphereGeometry args={[0.15, seg / 2, seg / 2]} />
          <meshPhysicalMaterial {...wax} />
        </mesh>
      ))}

      {/* feet */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.02, 0.34]} scale={[1, 0.62, 1.25]}>
          <sphereGeometry args={[0.19, seg / 2, seg / 2]} />
          <meshPhysicalMaterial {...wax} />
        </mesh>
      ))}

      {/* wick on the crown */}
      <mesh position={[0, 1.54, 0]}>
        <cylinderGeometry args={[0.011, 0.011, 0.11, 6]} />
        <meshStandardMaterial color="#2b2118" roughness={0.9} />
      </mesh>

      {lit && (
        <>
          <group ref={flame} position={[0, 1.65, 0]}>
            <mesh>
              <sphereGeometry args={[0.042, 18, 18]} />
              <meshBasicMaterial color="#FFD9A0" toneMapped={false} />
            </mesh>
            <mesh scale={[1, 1.9, 1]} position={[0, 0.025, 0]}>
              <sphereGeometry args={[0.039, 18, 18]} />
              <meshBasicMaterial
                color="#FFB347" transparent opacity={0.75}
                blending={THREE.AdditiveBlending} toneMapped={false}
              />
            </mesh>
          </group>
          <mesh position={[0, 1.68, 0]}>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshBasicMaterial
              color="#E3C767" transparent opacity={0.22}
              blending={THREE.AdditiveBlending} toneMapped={false} depthWrite={false}
            />
          </mesh>
          <pointLight ref={light} color="#FFB347" distance={4.5} decay={2} position={[0, 1.7, 0]} />
        </>
      )}
    </group>
  )
}

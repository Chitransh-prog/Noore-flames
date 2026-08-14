'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

/** Sculpted bear candle in ivory soy wax. Head + body + ears + limbs +
 *  a flickering wick on top of the head. Kept low-poly so it renders
 *  fast on integrated GPUs. */
export default function TeddyCandle({
  tier = 'high',
  lit = true,
  autoRotate = true,
}: {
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
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.24

    if (lit && flame.current) {
      const flicker = 1 + Math.sin(t * 12) * 0.06 + Math.sin(t * 27) * 0.03
      flame.current.scale.set(1, flicker, 1)
      flame.current.position.x = Math.sin(t * 3.1) * 0.006
      if (light.current) light.current.intensity = 1.6 * flicker
    }
  })

  const wax = <meshPhysicalMaterial color="#F2E7D2" roughness={0.72} transmission={0.28} thickness={0.4} ior={1.44} />

  return (
    <group ref={group} position={[0, -0.4, 0]}>
      {/* body — chubby sphere */}
      <mesh position={[0, 0.15, 0]} scale={[1, 1.05, 1]}>
        <sphereGeometry args={[0.55, seg, seg]} />
        {wax}
      </mesh>

      {/* head */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.42, seg, seg]} />
        {wax}
      </mesh>

      {/* ears */}
      {[[-0.28, 1.12, 0], [0.28, 1.12, 0]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.14, seg / 2, seg / 2]} />
          {wax}
        </mesh>
      ))}

      {/* snout */}
      <mesh position={[0, 0.75, 0.36]}>
        <sphereGeometry args={[0.16, seg / 2, seg / 2]} />
        {wax}
      </mesh>

      {/* nose */}
      <mesh position={[0, 0.8, 0.5]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#2a2118" roughness={0.5} />
      </mesh>

      {/* eyes */}
      {[[-0.15, 0.92, 0.36], [0.15, 0.92, 0.36]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#2a2118" roughness={0.4} />
        </mesh>
      ))}

      {/* arms */}
      {[[-0.5, 0.25, 0.1], [0.5, 0.25, 0.1]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} rotation={[0, 0, i === 0 ? 0.4 : -0.4]}>
          <sphereGeometry args={[0.22, seg / 2, seg / 2]} />
          {wax}
        </mesh>
      ))}

      {/* legs */}
      {[[-0.28, -0.4, 0.1], [0.28, -0.4, 0.1]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} scale={[1, 0.85, 1]}>
          <sphereGeometry args={[0.28, seg / 2, seg / 2]} />
          {wax}
        </mesh>
      ))}

      {/* wick on top of head */}
      <mesh position={[0, 1.28, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.08, 6]} />
        <meshStandardMaterial color="#2b2118" roughness={0.9} />
      </mesh>

      {lit && (
        <>
          <group ref={flame} position={[0, 1.36, 0]}>
            <mesh>
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshBasicMaterial color="#FFD9A0" toneMapped={false} />
            </mesh>
            <mesh scale={[1, 1.8, 1]} position={[0, 0.025, 0]}>
              <sphereGeometry args={[0.036, 16, 16]} />
              <meshBasicMaterial color="#FFB347" transparent opacity={0.7} blending={THREE.AdditiveBlending} toneMapped={false} />
            </mesh>
          </group>
          <pointLight ref={light} color="#FFB347" distance={4} decay={2} intensity={1.6} position={[0, 1.4, 0]} />
        </>
      )}
    </group>
  )
}

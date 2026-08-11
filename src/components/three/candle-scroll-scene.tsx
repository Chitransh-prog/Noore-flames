'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

const damp = THREE.MathUtils.damp

export default function CandleScrollScene({
  progress,
  tier,
  reduced,
}: {
  progress: MotionValue<number>
  tier: Tier
  reduced?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const wax = useRef<THREE.Mesh>(null)
  const flame = useRef<THREE.Group>(null)
  const halo = useRef<THREE.Mesh>(null)
  const light = useRef<THREE.PointLight>(null)
  const smoke = useRef<THREE.Mesh>(null)

  const seg = tier === 'high' ? 48 : 24

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime
    const p = reduced ? 0.5 : progress.get()

    // ignition 10%-35%, burn through, guttering after 85%
    const ignite = THREE.MathUtils.smoothstep(p, 0.1, 0.35)
    const gutter = 1 - THREE.MathUtils.smoothstep(p, 0.85, 1)
    const burn = ignite * gutter

    const flicker = 1 + Math.sin(t * 12) * 0.07 + Math.sin(t * 27.3) * 0.035

    if (group.current) {
      group.current.rotation.y = damp(group.current.rotation.y, p * 0.9, 3.5, dt)
    }

    if (flame.current) {
      const s = burn * flicker
      flame.current.scale.set(damp(flame.current.scale.x, burn, 6, dt), s, burn)
      flame.current.position.x = Math.sin(t * 3.1) * 0.01
    }

    if (halo.current) {
      const m = halo.current.material as THREE.MeshBasicMaterial
      m.opacity = damp(m.opacity, burn * 0.3, 6, dt)
      halo.current.scale.setScalar(0.9 + flicker * 0.15)
    }

    if (light.current) {
      light.current.intensity = damp(light.current.intensity, burn * 2.6 * flicker, 8, dt)
    }

    // wax melts down as it burns
    const melt = THREE.MathUtils.smoothstep(p, 0.3, 1) * 0.4
    if (wax.current) {
      wax.current.scale.y = damp(wax.current.scale.y, 1 - melt, 4, dt)
      wax.current.position.y = damp(wax.current.position.y, -0.5 * melt, 4, dt)
    }

    // smoke wisp only once the flame is dying
    if (smoke.current) {
      const m = smoke.current.material as THREE.MeshBasicMaterial
      const dying = THREE.MathUtils.smoothstep(p, 0.86, 0.97) * (1 - THREE.MathUtils.smoothstep(p, 0.97, 1))
      m.opacity = damp(m.opacity, dying * 0.22, 5, dt)
      smoke.current.position.y = 1.1 + ((t * 0.35) % 1.2)
      smoke.current.rotation.y = t * 0.6
    }
  })

  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 5, 3]} angle={0.35} penumbra={1} intensity={1.4} />

      <group ref={group} position={[0, -0.4, 0]}>
        {/* amber glass vessel */}
        <mesh>
          <cylinderGeometry args={[0.72, 0.66, 1.5, seg, 1, true]} />
          <meshPhysicalMaterial
            color="#B98A3A"
            transmission={0.86}
            thickness={0.35}
            roughness={0.14}
            ior={1.48}
            side={THREE.DoubleSide}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, -0.74, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.04, seg]} />
          <meshPhysicalMaterial color="#8A6528" roughness={0.3} />
        </mesh>

        {/* wax */}
        <mesh ref={wax} position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.66, 0.62, 1.2, seg]} />
          <meshPhysicalMaterial
            color="#F2E7D2"
            roughness={0.72}
            transmission={0.35}
            thickness={0.5}
            ior={1.44}
          />
        </mesh>

        {/* wick */}
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.16, 6]} />
          <meshStandardMaterial color="#2b2118" roughness={0.9} />
        </mesh>

        {/* flame — additive layers instead of a bloom pass, which costs nothing */}
        <group ref={flame} position={[0, 0.72, 0]} scale={0}>
          <mesh>
            <sphereGeometry args={[0.055, 20, 20]} />
            <meshBasicMaterial color="#FFD9A0" toneMapped={false} />
          </mesh>
          <mesh scale={[1, 1.9, 1]} position={[0, 0.03, 0]}>
            <sphereGeometry args={[0.05, 20, 20]} />
            <meshBasicMaterial color="#FFB347" transparent opacity={0.75} blending={THREE.AdditiveBlending} toneMapped={false} />
          </mesh>
        </group>

        <mesh ref={halo} position={[0, 0.78, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#E3C767" transparent opacity={0} blending={THREE.AdditiveBlending} toneMapped={false} depthWrite={false} />
        </mesh>

        <pointLight ref={light} color="#FFB347" distance={5} decay={2} intensity={0} position={[0, 0.8, 0]} />

        <mesh ref={smoke} position={[0, 1.1, 0]}>
          <coneGeometry args={[0.06, 0.5, 8, 1, true]} />
          <meshBasicMaterial color="#9a927f" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.2, 0]} opacity={0.4} scale={8} blur={2.4} far={3} frames={tier === 'high' ? Infinity : 1} />
      <Environment preset="apartment" resolution={tier === 'high' ? 256 : 128} />
    </>
  )
}

'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Environment, ContactShadows } from '@react-three/drei'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

interface Props {
  progress: MotionValue<number>
  accent?: string
  tier: Tier
  reduced?: boolean
}

const damp = THREE.MathUtils.damp

export default function PerfumeScrollScene({ progress, accent = '#C9A227', tier, reduced }: Props) {
  const group = useRef<THREE.Group>(null)
  const cap = useRef<THREE.Group>(null)
  const liquid = useRef<THREE.Mesh>(null)
  const bandA = useRef<THREE.Mesh>(null)

  const profile = useMemo(() => {
    const silhouette: [number, number][] = [
      [0.0, -1.0], [0.62, -1.0], [0.68, -0.92], [0.7, -0.2],
      [0.7, 0.55], [0.62, 0.72], [0.3, 0.8], [0.22, 0.85], [0.0, 0.85],
    ]
    return silhouette.map(([x, y]) => new THREE.Vector2(x, y))
  }, [])

  const segments = tier === 'high' ? 64 : 32

  useFrame((state, delta) => {
    // clamp delta so a backgrounded tab doesn't fling the animation on return
    const dt = Math.min(delta, 0.1)
    const p = reduced ? 0.35 : progress.get()

    if (group.current) {
      group.current.rotation.y = damp(group.current.rotation.y, p * Math.PI * 1.6, 4, dt)
      group.current.rotation.z = damp(group.current.rotation.z, Math.sin(p * Math.PI) * 0.08, 4, dt)
      group.current.position.y = damp(group.current.position.y, -0.1 + Math.sin(p * Math.PI) * 0.14, 4, dt)
    }

    // cap lifts away between 15% and 55% of the section
    const lift = THREE.MathUtils.smoothstep(p, 0.15, 0.55)
    if (cap.current) {
      cap.current.position.y = damp(cap.current.position.y, 1.15 + lift * 0.85, 5, dt)
      cap.current.rotation.y = damp(cap.current.rotation.y, lift * Math.PI * 1.2, 5, dt)
    }

    // liquid level falls in the back half
    const drain = THREE.MathUtils.smoothstep(p, 0.45, 0.95)
    if (liquid.current) {
      const h = 1.35 * (1 - drain * 0.55)
      liquid.current.scale.y = damp(liquid.current.scale.y, h / 1.35, 5, dt)
      liquid.current.position.y = damp(liquid.current.position.y, -0.28 - (1.35 - h) / 2, 5, dt)
    }

    if (bandA.current) {
      bandA.current.rotation.z = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <spotLight position={[4, 6, 4]} angle={0.32} penumbra={1} intensity={2.4} />
      <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#E3C767" />

      <group ref={group} position={[0, -0.1, 0]}>
        <mesh>
          <latheGeometry args={[profile, segments]} />
          {tier === 'high' ? (
            <MeshTransmissionMaterial
              thickness={0.85}
              roughness={0.06}
              transmission={1}
              ior={1.52}
              chromaticAberration={0.045}
              distortion={0.16}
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

        <mesh ref={liquid} position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.6, 0.55, 1.35, segments / 2]} />
          <meshPhysicalMaterial
            color={accent}
            transmission={0.72}
            roughness={0.24}
            ior={1.36}
            thickness={0.6}
          />
        </mesh>

        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.14, segments / 2]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.22} />
        </mesh>

        <group ref={cap} position={[0, 1.15, 0]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.3, 0.42, 6]} />
            <meshStandardMaterial color="#1a1713" metalness={0.65} roughness={0.35} />
          </mesh>
        </group>

        <mesh ref={bandA} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.705, 0.012, 8, tier === 'high' ? 80 : 40]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.3} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.4, 0]} opacity={0.32} scale={9} blur={2.6} far={3} frames={tier === 'high' ? Infinity : 1} />
      <Environment preset="studio" resolution={tier === 'high' ? 256 : 128} />
    </>
  )
}

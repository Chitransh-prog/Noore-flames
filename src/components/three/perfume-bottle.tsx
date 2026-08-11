'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  accent?: string
  autoRotate?: boolean
}

/**
 * Procedural flacon — a lathed glass body, gold collar and cap.
 * No .glb needed; if the client supplies one, ProductViewer loads it instead.
 */
export default function PerfumeBottle({ accent = '#C9A227', autoRotate = true }: Props) {
  const group = useRef<THREE.Group>(null)

  const bodyProfile = useMemo(() => {
    const pts: THREE.Vector2[] = []
    // x = radius, y = height. Squared shoulders, tapered base.
    const silhouette: [number, number][] = [
      [0.0, -1.0], [0.62, -1.0], [0.68, -0.92], [0.7, -0.2],
      [0.7, 0.55], [0.62, 0.72], [0.3, 0.8], [0.22, 0.85], [0.0, 0.85],
    ]
    silhouette.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)))
    return pts
  }, [])

  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.25
  })

  return (
    <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={group} position={[0, -0.1, 0]}>
        {/* glass body */}
        <mesh castShadow>
          <latheGeometry args={[bodyProfile, 64]} />
          <MeshTransmissionMaterial
            thickness={0.85}
            roughness={0.06}
            transmission={1}
            ior={1.52}
            chromaticAberration={0.04}
            anisotropy={0.2}
            distortion={0.15}
            distortionScale={0.3}
            temporalDistortion={0.05}
            color="#ffffff"
            attenuationDistance={1.4}
            attenuationColor={accent}
          />
        </mesh>

        {/* liquid */}
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.6, 0.55, 1.35, 48]} />
          <meshPhysicalMaterial
            color={accent}
            transmission={0.75}
            roughness={0.25}
            ior={1.35}
            thickness={0.6}
          />
        </mesh>

        {/* gold collar */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.14, 48]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.22} />
        </mesh>

        {/* cap */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.42, 6]} />
          <meshStandardMaterial color="#1a1713" metalness={0.65} roughness={0.35} />
        </mesh>

        {/* engraved band */}
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.705, 0.012, 12, 80]} />
          <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

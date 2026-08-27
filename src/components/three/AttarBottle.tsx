'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface AttarBottleProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  accentColor?: string
  explodeProgress?: number
}

/**
 * Procedural Octagonal Attar Glass Vial with Crown Cap and Glass Applicator Dip Rod (img2threejs pattern).
 */
export default function AttarBottle({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#A86A2A',
  explodeProgress = 0,
}: AttarBottleProps) {
  const groupRef = useRef<THREE.Group>(null)
  const crownRef = useRef<THREE.Group>(null)
  const neckRef = useRef<THREE.Mesh>(null)
  const labelRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y -= dt * 0.2
    }

    // Smooth position interpolation for exploded view
    if (crownRef.current) {
      crownRef.current.position.y = THREE.MathUtils.lerp(crownRef.current.position.y, 0.88 + explodeProgress * 0.65, 0.1)
    }
    if (neckRef.current) {
      neckRef.current.position.y = THREE.MathUtils.lerp(neckRef.current.position.y, 0.62 + explodeProgress * 0.3, 0.1)
    }
    if (labelRef.current) {
      labelRef.current.position.z = THREE.MathUtils.lerp(labelRef.current.position.z, 0.39 + explodeProgress * 0.18, 0.1)
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Octagonal Artisanal Glass Vial Body (vial__pivot) */}
      <mesh name="vial__pivot" position={[0, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 1.1, 8]} />
        <meshPhysicalMaterial
          color="#FCFBF8"
          transmission={0.94}
          opacity={0.98}
          transparent
          roughness={0.06}
          ior={1.52}
          thickness={0.55}
          reflectivity={0.88}
        />
      </mesh>

      {/* Warm Concentrated Attar Oil Volume (oil__pivot) */}
      <mesh name="oil__pivot" position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.9, 8]} />
        <meshPhysicalMaterial
          color={accentColor}
          transmission={0.68}
          roughness={0.18}
          ior={1.42}
          thickness={0.45}
        />
      </mesh>

      {/* Decorative Gold Filigree Neck Ring (neck__pivot) */}
      <mesh ref={neckRef} name="neck__pivot" position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.18, 16]} />
        <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* Golden Domed Crown Cap with Glass Dip Applicator (crown__pivot) */}
      <group ref={crownRef} name="crown__pivot" position={[0, 0.88, 0]}>
        <mesh>
          <sphereGeometry args={[0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#A98950" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.1, 16]} />
          <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Traditional Glass Dip Stick Applicator extending down */}
        <mesh name="glassRod__pivot" position={[0, -0.65, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.1, 12]} />
          <meshPhysicalMaterial color="#FCFBF8" transmission={0.95} opacity={0.9} transparent roughness={0.05} />
        </mesh>
      </group>

      {/* Intimate Parchment Label (label__pivot) */}
      <group ref={labelRef} name="label__pivot" position={[0, -0.02, 0.39]}>
        <mesh>
          <planeGeometry args={[0.42, 0.65]} />
          <meshStandardMaterial color="#F7F4EE" roughness={0.8} />
        </mesh>
        <Text
          position={[0, 0.15, 0.01]}
          fontSize={0.042}
          color="#7D5C1A"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          ATTAR
        </Text>
        <Text
          position={[0, -0.02, 0.01]}
          fontSize={0.045}
          color="#181716"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          MUKHALLAT
        </Text>
        <Text
          position={[0, -0.18, 0.01]}
          fontSize={0.03}
          color="#7A6F5E"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          PURE OIL
        </Text>
      </group>
    </group>
  )
}


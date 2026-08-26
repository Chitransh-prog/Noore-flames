'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface PerfumeBottleProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  accentColor?: string
  tier?: 'high' | 'medium' | 'low'
  interactive?: boolean
}

export default function PerfumeBottle({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#C8AE7A',
  tier = 'high',
}: PerfumeBottleProps) {
  const groupRef = useRef<THREE.Group>(null)
  const innerLiquidRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.25
    }
  })

  // Heavy glass bottle profile
  const profile = [
    new THREE.Vector2(0.0, -1.1),
    new THREE.Vector2(0.68, -1.1),
    new THREE.Vector2(0.72, -1.02),
    new THREE.Vector2(0.74, 0.45),
    new THREE.Vector2(0.68, 0.7),
    new THREE.Vector2(0.32, 0.8),
    new THREE.Vector2(0.24, 0.88),
    new THREE.Vector2(0.0, 0.88),
  ]

  const segments = tier === 'high' ? 64 : 32

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Outer Heavy Glass Body */}
      <mesh position={[0, 0, 0]}>
        <latheGeometry args={[profile, segments]} />
        <meshPhysicalMaterial
          color="#FCFBF8"
          transmission={0.94}
          opacity={1}
          transparent
          roughness={0.06}
          ior={1.52}
          thickness={0.7}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* Inner Amber/Gold Fragrance Liquid */}
      <mesh ref={innerLiquidRef} position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.62, 0.58, 1.25, segments / 2]} />
        <meshPhysicalMaterial
          color={accentColor}
          transmission={0.75}
          opacity={0.9}
          transparent
          roughness={0.18}
          ior={1.38}
          thickness={0.5}
        />
      </mesh>

      {/* Gold Collar / Spray Pump */}
      <mesh position={[0, 0.94, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.16, 32]} />
        <meshStandardMaterial color="#D4AA50" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Luxury Metallic Cap */}
      <group position={[0, 1.22, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.42, 8]} />
          <meshStandardMaterial color="#181716" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Fine gold rim on cap */}
        <mesh position={[0, -0.19, 0]}>
          <cylinderGeometry args={[0.325, 0.325, 0.04, 32]} />
          <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>

      {/* Front Minimalist Parchment Label */}
      <group position={[0, -0.05, 0.745]}>
        <mesh>
          <planeGeometry args={[0.78, 0.95]} />
          <meshStandardMaterial color="#F7F4EE" roughness={0.7} />
        </mesh>

        {/* Brand Name Label Text */}
        <Text
          position={[0, 0.22, 0.01]}
          fontSize={0.075}
          color="#181716"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.2}
          font="/fonts/PlayfairDisplay-Regular.ttf"
        >
          NOOR-E-FLAMES
        </Text>

        <Text
          position={[0, 0.05, 0.01]}
          fontSize={0.05}
          color="#7D5C1A"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          OUD NOIR
        </Text>

        <Text
          position={[0, -0.18, 0.01]}
          fontSize={0.038}
          color="#7A6F5E"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.25}
        >
          EAU DE PARFUM
        </Text>
      </group>
    </group>
  )
}

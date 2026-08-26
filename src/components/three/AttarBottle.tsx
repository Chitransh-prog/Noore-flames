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
}

export default function AttarBottle({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#A86A2A',
}: AttarBottleProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y -= dt * 0.2
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Octagonal Artisanal Glass Vial */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 1.1, 8]} />
        <meshPhysicalMaterial
          color="#FCFBF8"
          transmission={0.92}
          opacity={1}
          transparent
          roughness={0.08}
          ior={1.5}
          thickness={0.5}
          reflectivity={0.85}
        />
      </mesh>

      {/* Warm Amber Attar Oil inside */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.9, 8]} />
        <meshPhysicalMaterial
          color={accentColor}
          transmission={0.65}
          roughness={0.2}
          ior={1.4}
          thickness={0.4}
        />
      </mesh>

      {/* Decorative Gold Filigree Neck */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.18, 16]} />
        <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* Golden Domed Crown Cap */}
      <group position={[0, 0.88, 0]}>
        <mesh>
          <sphereGeometry args={[0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#A98950" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.1, 16]} />
          <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Intimate Parchment Label */}
      <group position={[0, -0.02, 0.39]}>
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
          letterSpacing={0.15}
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
          font="/fonts/PlayfairDisplay-Regular.ttf"
        >
          MUKHALLAT
        </Text>
        <Text
          position={[0, -0.18, 0.01]}
          fontSize={0.03}
          color="#7A6F5E"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.2}
        >
          PURE OIL
        </Text>
      </group>
    </group>
  )
}

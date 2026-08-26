'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import Flame from './Flame'
import Smoke from './Smoke'

interface CandleModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

export default function CandleModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: CandleModelProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.15
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Matte Dark Ceramic Vessel */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.65, 0.62, 1.2, 48]} />
        <meshStandardMaterial
          color="#181716"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Natural Soy Wax Pool Top */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.61, 0.61, 0.05, 48]} />
        <meshStandardMaterial
          color="#F5F0E8"
          roughness={0.4}
        />
      </mesh>

      {/* Natural Cotton Wick */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
        <meshStandardMaterial color="#3A2B22" roughness={0.9} />
      </mesh>

      {/* Realistic Flickering Flame */}
      <Flame position={[0, 0.55, 0]} scale={1.1} />

      {/* Gentle Smoke rising */}
      <Smoke position={[0, 0.8, 0]} count={18} />

      {/* Minimal Brand Label on Ceramic Vessel */}
      <group position={[0, -0.15, 0.655]}>
        <mesh>
          <planeGeometry args={[0.72, 0.5]} />
          <meshStandardMaterial color="#24211F" roughness={0.85} />
        </mesh>
        <Text
          position={[0, 0.08, 0.01]}
          fontSize={0.052}
          color="#D4AA50"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.2}
          font="/fonts/PlayfairDisplay-Regular.ttf"
        >
          NOOR-E-FLAMES
        </Text>
        <Text
          position={[0, -0.08, 0.01]}
          fontSize={0.038}
          color="#D8D1C5"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          CUTTING CHAI CANDLE
        </Text>
      </group>
    </group>
  )
}

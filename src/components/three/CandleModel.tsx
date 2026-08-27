'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import Flame from './Flame'
import Smoke from './Smoke'

interface CandleModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  explodeProgress?: number
}

/**
 * Procedural Artisanal Candle Jar with Wooden Lid, Soy Wax Pool, Flame & Smoke (img2threejs pattern).
 */
export default function CandleModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  explodeProgress = 0,
}: CandleModelProps) {
  const groupRef = useRef<THREE.Group>(null)
  const lidRef = useRef<THREE.Group>(null)
  const flameRef = useRef<THREE.Group>(null)
  const labelRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.15
    }

    // Smooth position interpolation for exploded view (img2threejs pivot breakdown)
    if (lidRef.current) {
      lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 0.52 + explodeProgress * 0.7, 0.1)
    }
    if (flameRef.current) {
      flameRef.current.position.y = THREE.MathUtils.lerp(flameRef.current.position.y, 0.55 + explodeProgress * 0.35, 0.1)
    }
    if (labelRef.current) {
      labelRef.current.position.z = THREE.MathUtils.lerp(labelRef.current.position.z, 0.655 + explodeProgress * 0.2, 0.1)
    }
  })

  // Procedural lathe profile traced from luxury ceramic jar profile
  const profile = useMemo(() => {
    const curvePoints = [
      new THREE.Vector2(0.0, -0.75),
      new THREE.Vector2(0.58, -0.75),
      new THREE.Vector2(0.63, -0.7),
      new THREE.Vector2(0.65, 0.0),
      new THREE.Vector2(0.64, 0.38),
      new THREE.Vector2(0.67, 0.44),
      new THREE.Vector2(0.0, 0.44),
    ]
    const spline = new THREE.CatmullRomCurve3(
      curvePoints.map((p) => new THREE.Vector3(p.x, p.y, 0)),
      false,
      'centripetal',
      0.25
    )
    const sampled = spline.getPoints(32)
    return sampled.map((p) => new THREE.Vector2(p.x, p.y))
  }, [])

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Matte Dark Ceramic Vessel Body (vessel__pivot) */}
      <mesh name="vessel__pivot" position={[0, 0, 0]}>
        <latheGeometry args={[profile, 48]} />
        <meshStandardMaterial
          color="#181716"
          roughness={0.82}
          metalness={0.12}
        />
      </mesh>

      {/* Natural Soy Wax Pool Surface (wax__pivot) */}
      <mesh name="wax__pivot" position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.61, 0.61, 0.05, 48]} />
        <meshStandardMaterial
          color="#F5F0E8"
          roughness={0.4}
        />
      </mesh>

      {/* Natural Cotton Wick (wick__pivot) */}
      <mesh name="wick__pivot" position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
        <meshStandardMaterial color="#3A2B22" roughness={0.9} />
      </mesh>

      {/* Realistic Flickering Flame & Smoke (flame__pivot) */}
      <group ref={flameRef} name="flame__pivot">
        <Flame position={[0, 0.55, 0]} scale={1.1} />
        <Smoke position={[0, 0.8, 0]} count={18} />
      </group>

      {/* Artisanal Wooden Lid (lid__pivot) */}
      <group ref={lidRef} name="lid__pivot" position={[0, 0.52, 0]}>
        <mesh>
          <cylinderGeometry args={[0.68, 0.68, 0.08, 48]} />
          <meshStandardMaterial color="#6B4E31" roughness={0.7} metalness={0.05} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.04, 48]} />
          <meshStandardMaterial color="#4A341E" roughness={0.8} />
        </mesh>
      </group>

      {/* Minimal Brand Label on Ceramic Vessel (label__pivot) */}
      <group ref={labelRef} name="label__pivot" position={[0, -0.15, 0.655]}>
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
          letterSpacing={0.15}
        >
          NOOR-E-FLAMES
        </Text>
        <Text
          position={[0, -0.08, 0.01]}
          fontSize={0.038}
          color="#D8D1C5"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          CUTTING CHAI CANDLE
        </Text>
      </group>
    </group>
  )
}


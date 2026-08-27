'use client'

import { useRef, useMemo } from 'react'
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
  explodeProgress?: number
}

/**
 * Procedural Luxury Perfume Bottle inspired by img2threejs tracing & part-hierarchy.
 * Includes smooth vector profile curves and modular explodeProgress controls.
 */
export default function PerfumeBottle({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#C8AE7A',
  tier = 'high',
  explodeProgress = 0,
}: PerfumeBottleProps) {
  const groupRef = useRef<THREE.Group>(null)
  const capRef = useRef<THREE.Group>(null)
  const pumpRef = useRef<THREE.Group>(null)
  const labelRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.2
    }

    // Smooth position interpolation for exploded view (img2threejs pivot breakdown)
    if (capRef.current) {
      capRef.current.position.y = THREE.MathUtils.lerp(capRef.current.position.y, 1.22 + explodeProgress * 0.6, 0.1)
    }
    if (pumpRef.current) {
      pumpRef.current.position.y = THREE.MathUtils.lerp(pumpRef.current.position.y, 0.94 + explodeProgress * 0.3, 0.1)
    }
    if (labelRef.current) {
      labelRef.current.position.z = THREE.MathUtils.lerp(labelRef.current.position.z, 0.745 + explodeProgress * 0.2, 0.1)
    }
  })

  // Procedural smooth spline profile traced from luxury perfume silhouette
  const profile = useMemo(() => {
    const curvePoints = [
      new THREE.Vector2(0.0, -1.1),
      new THREE.Vector2(0.65, -1.1),
      new THREE.Vector2(0.72, -1.0),
      new THREE.Vector2(0.74, -0.4),
      new THREE.Vector2(0.74, 0.4),
      new THREE.Vector2(0.68, 0.65),
      new THREE.Vector2(0.35, 0.78),
      new THREE.Vector2(0.24, 0.88),
      new THREE.Vector2(0.0, 0.88),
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

  const segments = tier === 'high' ? 64 : 32

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Outer Heavy Glass Body (bottle__pivot) */}
      <mesh name="bottle__pivot" position={[0, 0, 0]}>
        <latheGeometry args={[profile, segments]} />
        <meshPhysicalMaterial
          color="#FCFBF8"
          transmission={0.94}
          opacity={0.98}
          transparent
          roughness={0.05}
          ior={1.52}
          thickness={0.75}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
          reflectivity={0.92}
        />
      </mesh>

      {/* Inner Fragrance Liquid Volume (liquid__pivot) */}
      <mesh name="liquid__pivot" position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.62, 0.58, 1.25, segments / 2]} />
        <meshPhysicalMaterial
          color={accentColor}
          transmission={0.75}
          opacity={0.9}
          transparent
          roughness={0.16}
          ior={1.38}
          thickness={0.55}
        />
      </mesh>

      {/* Dip Tube */}
      <mesh name="dipTube__pivot" position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.6, 12]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={0.6} transparent roughness={0.1} />
      </mesh>

      {/* Metallic Spray Pump & Collar (pump__pivot) */}
      <group ref={pumpRef} name="pump__pivot" position={[0, 0.94, 0]}>
        <mesh>
          <cylinderGeometry args={[0.26, 0.26, 0.16, 32]} />
          <meshStandardMaterial color="#D4AA50" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
          <meshStandardMaterial color="#E8C872" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* Luxury Metallic & Octagonal Cap (cap__pivot) */}
      <group ref={capRef} name="cap__pivot" position={[0, 1.22, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.42, 8]} />
          <meshStandardMaterial color="#181716" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Fine gold band on cap */}
        <mesh position={[0, -0.19, 0]}>
          <cylinderGeometry args={[0.325, 0.325, 0.04, 32]} />
          <meshStandardMaterial color="#D4AA50" metalness={0.98} roughness={0.12} />
        </mesh>
      </group>

      {/* Front Minimalist Parchment Label (label__pivot) */}
      <group ref={labelRef} name="label__pivot" position={[0, -0.05, 0.745]}>
        <mesh>
          <planeGeometry args={[0.78, 0.95]} />
          <meshStandardMaterial color="#F7F4EE" roughness={0.7} />
        </mesh>

        <Text
          position={[0, 0.22, 0.01]}
          fontSize={0.075}
          color="#181716"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          NOOR-E-FLAMES
        </Text>

        <Text
          position={[0, 0.05, 0.01]}
          fontSize={0.05}
          color="#7D5C1A"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          OUD NOIR
        </Text>

        <Text
          position={[0, -0.18, 0.01]}
          fontSize={0.038}
          color="#7A6F5E"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.2}
        >
          EAU DE PARFUM
        </Text>
      </group>
    </group>
  )
}


'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

/**
 * Sculptural bear candle built via procedural vector extrusion & lathe silhouette (img2threejs pattern).
 * High transmission + high roughness delivers an authentic artisanal soy wax look.
 */
export default function BearCandle({
  color = '#F2E7D2',
  tier = 'high',
  lit = true,
  autoRotate = true,
}: {
  color?: string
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
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.25

    if (lit) {
      const flicker = 1 + Math.sin(t * 12) * 0.08 + Math.sin(t * 26.7) * 0.04
      if (flame.current) {
        flame.current.scale.set(1, flicker, 1)
        flame.current.position.x = Math.sin(t * 3.4) * 0.006
      }
      if (light.current) light.current.intensity = 1.9 * flicker
    }
  })

  // Procedurally traced bear silhouette shape for extrusion
  const bearExtrudeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Traced bear silhouette outline (bottom left -> base -> ears -> head -> bottom right)
    shape.moveTo(-0.4, 0.0)
    shape.bezierCurveTo(-0.55, 0.2, -0.52, 0.5, -0.42, 0.7) // Left leg / torso
    shape.bezierCurveTo(-0.48, 0.85, -0.45, 1.1, -0.32, 1.25) // Left shoulder
    shape.bezierCurveTo(-0.38, 1.45, -0.2, 1.55, -0.12, 1.42) // Left ear
    shape.bezierCurveTo(-0.06, 1.5, 0.06, 1.5, 0.12, 1.42) // Crown of head
    shape.bezierCurveTo(0.2, 1.55, 0.38, 1.45, 0.32, 1.25) // Right ear
    shape.bezierCurveTo(0.45, 1.1, 0.48, 0.85, 0.42, 0.7) // Right shoulder
    shape.bezierCurveTo(0.52, 0.5, 0.55, 0.2, 0.4, 0.0) // Right leg / torso
    shape.closePath()

    const extrudeSettings = {
      steps: 2,
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.14,
      bevelOffset: 0,
      bevelSegments: tier === 'high' ? 8 : 4,
    }
    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings)
    geom.center()
    return geom
  }, [tier])

  // shared wax material props
  const wax = {
    color,
    roughness: 0.62,
    transmission: tier === 'high' ? 0.42 : 0.2,
    thickness: 0.85,
    ior: 1.44,
    clearcoat: 0.15,
    clearcoatRoughness: 0.6,
  }

  return (
    <group ref={group} position={[0, -0.45, 0]} scale={1.15}>
      {/* Central Procedural Bear Sculpt Body (body__pivot) */}
      <mesh name="body__pivot" geometry={bearExtrudeGeometry} position={[0, 0.72, 0]}>
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* Soft Muzzle / Snout Accent (snout__pivot) */}
      <mesh name="snout__pivot" position={[0, 1.08, 0.28]} scale={[1.15, 0.85, 0.9]}>
        <sphereGeometry args={[0.14, seg / 2, seg / 2]} />
        <meshPhysicalMaterial {...wax} />
      </mesh>

      {/* Seated Paws (paws__pivot) */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} name="paw__pivot" position={[x, 0.12, 0.28]} scale={[1, 0.62, 1.25]}>
          <sphereGeometry args={[0.19, seg / 2, seg / 2]} />
          <meshPhysicalMaterial {...wax} />
        </mesh>
      ))}

      {/* Wick on the crown (wick__pivot) */}
      <mesh name="wick__pivot" position={[0, 1.54, 0]}>
        <cylinderGeometry args={[0.011, 0.011, 0.11, 6]} />
        <meshStandardMaterial color="#2b2118" roughness={0.9} />
      </mesh>

      {lit && (
        <group name="flame__pivot">
          <group ref={flame} position={[0, 1.65, 0]}>
            <mesh>
              <sphereGeometry args={[0.042, 18, 18]} />
              <meshBasicMaterial color="#FFD9A0" toneMapped={false} />
            </mesh>
            <mesh scale={[1, 1.9, 1]} position={[0, 0.025, 0]}>
              <sphereGeometry args={[0.039, 18, 18]} />
              <meshBasicMaterial
                color="#FFB347" transparent opacity={0.75}
                blending={THREE.AdditiveBlending} toneMapped={false}
              />
            </mesh>
          </group>
          <mesh position={[0, 1.68, 0]}>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshBasicMaterial
              color="#E3C767" transparent opacity={0.22}
              blending={THREE.AdditiveBlending} toneMapped={false} depthWrite={false}
            />
          </mesh>
          <pointLight ref={light} color="#FFB347" distance={4.5} decay={2} position={[0, 1.7, 0]} />
        </group>
      )}
    </group>
  )
}


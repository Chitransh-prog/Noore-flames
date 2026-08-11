'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import PerfumeFlacon from './models/perfume-flacon'
import AttarVial from './models/attar-vial'
import CandleJar from './models/candle-jar'
import type { Tier } from '@/lib/hooks/use-device-tier'
import type { ProductKind } from '@/lib/commerce/types'

/**
 * Three objects on a slow carousel for collection headers.
 * Same kind repeated at different scales/heights reads as a family;
 * the mixed set is used on the "all products" view.
 */
export default function CollectionScene({
  kind,
  tier = 'high',
  reduced,
}: {
  kind?: ProductKind
  tier?: Tier
  reduced?: boolean
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (reduced || !group.current) return
    const dt = Math.min(delta, 0.1)
    group.current.rotation.y += dt * 0.12
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.06
  })

  const slots: { kind: ProductKind; pos: [number, number, number]; scale: number }[] = [
    { kind: kind ?? 'perfume', pos: [-1.7, 0, -0.6], scale: 0.72 },
    { kind: kind ?? 'attar', pos: [0, 0.1, 0.3], scale: 1 },
    { kind: kind ?? 'candle', pos: [1.7, -0.05, -0.6], scale: 0.78 },
  ]

  return (
    <>
      <ambientLight intensity={0.55} />
      <spotLight position={[4, 6, 4]} angle={0.32} penumbra={1} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#E3C767" />

      <group ref={group}>
        {slots.map((slot, i) => (
          <group key={i} position={slot.pos} scale={slot.scale}>
            {slot.kind === 'perfume' && <PerfumeFlacon tier={tier} autoRotate={false} />}
            {slot.kind === 'attar' && <AttarVial tier={tier} autoRotate={false} />}
            {slot.kind === 'candle' && <CandleJar tier={tier} autoRotate={false} lit={i === 1} />}
          </group>
        ))}
      </group>
    </>
  )
}

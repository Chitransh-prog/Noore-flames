'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { MotionValue } from 'framer-motion'
import PerfumeFlacon from './models/perfume-flacon'
import CandleJar from './models/candle-jar'
import AttarVial from './models/attar-vial'
import EmberField from './ember-field'
import type { Tier } from '@/lib/hooks/use-device-tier'

type Kind = 'perfume' | 'candle' | 'attar'

interface Slot {
  kind: Kind
  pos: [number, number, number]
  scale: number
  spin: number
  bob: number
  phase: number
  accent?: string
  lit?: boolean
}

/** Hero cluster. Centre object is largest; depth falls away left and right. */
const SLOTS: Slot[] = [
  { kind: 'perfume', pos: [0, 0.1, 0], scale: 1.05, spin: 0.16, bob: 0.09, phase: 0, accent: '#C9A227' },
  { kind: 'candle', pos: [-2.5, -0.35, -1.6], scale: 0.72, spin: -0.1, bob: 0.13, phase: 1.4, lit: true },
  { kind: 'attar', pos: [2.35, 0.45, -1.3], scale: 0.66, spin: 0.2, bob: 0.11, phase: 2.7, accent: '#6B3A12' },
  { kind: 'perfume', pos: [-3.6, 0.85, -3.4], scale: 0.5, spin: 0.13, bob: 0.16, phase: 4.1, accent: '#B5486A' },
  { kind: 'candle', pos: [3.5, -0.9, -3.1], scale: 0.52, spin: -0.15, bob: 0.14, phase: 5.3, lit: true },
  { kind: 'attar', pos: [-1.5, 1.15, -2.4], scale: 0.4, spin: 0.24, bob: 0.18, phase: 0.8, accent: '#9B3A4E' },
  { kind: 'perfume', pos: [1.5, -1.15, -2.2], scale: 0.44, spin: -0.18, bob: 0.15, phase: 3.3, accent: '#3E4A54' },
]

function FloatingItem({
  slot,
  tier,
  reduced,
}: {
  slot: Slot
  tier: Tier
  reduced?: boolean
}) {
  const ref = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!ref.current) return
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime

    if (!reduced) {
      ref.current.rotation.y += dt * slot.spin
      ref.current.position.y = slot.pos[1] + Math.sin(t * 0.55 + slot.phase) * slot.bob
      // faint sway so nothing looks pinned
      ref.current.rotation.z = Math.sin(t * 0.4 + slot.phase) * 0.045
      ref.current.position.x = slot.pos[0] + Math.sin(t * 0.3 + slot.phase) * 0.05
    }
  })

  return (
    <group ref={ref} position={slot.pos} scale={slot.scale}>
      {slot.kind === 'perfume' && (
        <PerfumeFlacon accent={slot.accent} tier={tier} autoRotate={false} />
      )}
      {slot.kind === 'attar' && (
        <AttarVial accent={slot.accent} tier={tier} autoRotate={false} />
      )}
      {slot.kind === 'candle' && (
        <CandleJar tier={tier} autoRotate={false} lit={slot.lit} />
      )}
    </group>
  )
}

export default function HeroFloatScene({
  tier,
  reduced,
  scroll,
}: {
  tier: Tier
  reduced?: boolean
  scroll?: MotionValue<number>
}) {
  const rig = useRef<THREE.Group>(null)
  const { viewport } = useThree()

  // On phones, drop the far background objects entirely.
  const slots = useMemo(() => {
    if (tier === 'low') return SLOTS.slice(0, 3)
    return SLOTS
  }, [tier])

  useFrame((state, delta) => {
    if (!rig.current) return
    const dt = Math.min(delta, 0.1)

    // cursor parallax — damped so it glides rather than snaps
    if (!reduced) {
      const px = (state.pointer.x * viewport.width) / 24
      const py = (state.pointer.y * viewport.height) / 24
      rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, px, 2.2, dt)
      rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, py, 2.2, dt)
      rig.current.rotation.y = THREE.MathUtils.damp(
        rig.current.rotation.y,
        state.pointer.x * 0.12,
        2.2,
        dt,
      )
    }

    // whole cluster recedes and lifts as the hero scrolls away
    if (scroll) {
      const p = scroll.get()
      rig.current.position.z = THREE.MathUtils.damp(rig.current.position.z, -p * 4.5, 3, dt)
      rig.current.scale.setScalar(THREE.MathUtils.damp(rig.current.scale.x, 1 - p * 0.25, 3, dt))
    }
  })

  return (
    <>
      {/* warm key from the lit candles' side */}
      <pointLight position={[-3, 0, 1]} color="#FFB347" intensity={1.6} distance={12} decay={2} />
      <pointLight position={[3, 1, 1]} color="#E3C767" intensity={0.9} distance={10} decay={2} />

      <group ref={rig}>
        {slots.map((slot, i) => (
          <FloatingItem key={i} slot={slot} tier={tier} reduced={reduced} />
        ))}
      </group>

      <EmberField tier={tier} reduced={reduced} scroll={scroll} />
    </>
  )
}

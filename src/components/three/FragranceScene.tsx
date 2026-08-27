'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import PerfumeBottle from './PerfumeBottle'
import AttarBottle from './AttarBottle'
import CandleModel from './CandleModel'
import BotanicalElements from './BotanicalElements'
import type { Tier } from '@/lib/hooks/use-device-tier'

interface FragranceSceneProps {
  progress?: MotionValue<number>
  tier?: Tier
}

export default function FragranceScene({ progress, tier = 'high' }: FragranceSceneProps) {
  const mainGroup = useRef<THREE.Group>(null)
  const perfumeRef = useRef<THREE.Group>(null)
  const attarRef = useRef<THREE.Group>(null)
  const candleRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    const p = progress ? progress.get() : 0
    const pointer = state.pointer

    // Mouse Parallax (smooth damp)
    const targetX = pointer.x * 0.4
    const targetY = pointer.y * 0.25 - p * 1.5

    if (mainGroup.current) {
      mainGroup.current.position.x = THREE.MathUtils.damp(mainGroup.current.position.x, targetX, 3, dt)
      mainGroup.current.position.y = THREE.MathUtils.damp(mainGroup.current.position.y, targetY, 3, dt)
      mainGroup.current.rotation.y = THREE.MathUtils.damp(mainGroup.current.rotation.y, pointer.x * 0.15 + p * 0.5, 3, dt)
    }

    // Floating animation for perfume
    if (perfumeRef.current) {
      perfumeRef.current.position.y = 0.1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08
    }

    // Floating animation for attar
    if (attarRef.current) {
      attarRef.current.position.y = -0.1 + Math.sin(state.clock.elapsedTime * 1.5 + 1) * 0.06
    }

    // Subtle drift for candle
    if (candleRef.current) {
      candleRef.current.position.y = -0.3 + Math.sin(state.clock.elapsedTime * 0.9 + 2) * 0.04
    }
  })

  // Calculate explode progress from scroll for img2threejs style disassembly
  const explodeProgress = progress ? Math.min(Math.max((progress.get() - 0.2) * 2, 0), 1) : 0

  return (
    <>
      {/* Lighting Rig tailored for luxury fragrance photography */}
      <ambientLight intensity={0.6} color="#FFF8EB" />
      <directionalLight position={[5, 8, 5]} intensity={1.8} color="#FFF4DF" castShadow />
      <directionalLight position={[-6, 3, -4]} intensity={0.8} color="#C8AE7A" />
      <pointLight position={[0, 4, 3]} intensity={1.2} color="#D4AA50" />
      <spotLight position={[0, 6, -2]} intensity={1.5} color="#A98950" angle={0.6} penumbra={1} />

      <group ref={mainGroup} position={[0, 0, 0]}>
        {/* Floating Luxury Perfume Bottle (Center-Right) */}
        <group ref={perfumeRef} position={[0.75, 0.1, 0.2]}>
          <PerfumeBottle scale={1.15} tier={tier} accentColor="#C8AE7A" explodeProgress={explodeProgress} />
        </group>

        {/* Traditional Luxury Attar Vial (Right Foreground) */}
        <group ref={attarRef} position={[2.0, -0.1, 0.6]}>
          <AttarBottle scale={1.1} accentColor="#A86A2A" explodeProgress={explodeProgress} />
        </group>

        {/* Handcrafted Candle with Flame (Left Foreground) */}
        <group ref={candleRef} position={[-1.4, -0.3, 0.5]}>
          <CandleModel scale={1.2} explodeProgress={explodeProgress} />
        </group>

        {/* Botanical Fragrance Vapor Particles */}
        <BotanicalElements count={tier === 'high' ? 50 : 25} />
      </group>
    </>
  )
}


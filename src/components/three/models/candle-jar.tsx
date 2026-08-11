'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

/** Draws the candle's quote into a canvas so it can wrap the glass. */
function useQuoteTexture(quote?: string) {
  const texture = useMemo(() => {
    if (!quote || typeof document === 'undefined') return null
    const c = document.createElement('canvas')
    c.width = 2048
    c.height = 512
    const ctx = c.getContext('2d')
    if (!ctx) return null

    ctx.clearRect(0, 0, c.width, c.height)
    ctx.fillStyle = 'rgba(201, 162, 39, 0.92)'
    ctx.font = 'italic 88px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    const text = quote.length > 46 ? `${quote.slice(0, 44)}…` : quote
    // twice around so both sides of the jar read
    ctx.fillText(text, c.width * 0.25, c.height / 2)
    ctx.fillText(text, c.width * 0.75, c.height / 2)

    // hairline rules above and below
    ctx.fillStyle = 'rgba(201, 162, 39, 0.45)'
    ctx.fillRect(0, 150, c.width, 2)
    ctx.fillRect(0, 360, c.width, 2)

    const tex = new THREE.CanvasTexture(c)
    tex.wrapS = THREE.RepeatWrapping
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [quote])

  useEffect(() => () => texture?.dispose(), [texture])
  return texture
}

export default function CandleJar({
  quote,
  tier = 'high',
  lit = true,
  autoRotate = true,
}: {
  quote?: string
  tier?: Tier
  lit?: boolean
  autoRotate?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const flame = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)
  const seg = tier === 'high' ? 48 : 24
  const quoteTex = useQuoteTexture(quote)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.22

    if (lit) {
      const flicker = 1 + Math.sin(t * 12) * 0.07 + Math.sin(t * 27.3) * 0.035
      if (flame.current) {
        flame.current.scale.set(1, flicker, 1)
        flame.current.position.x = Math.sin(t * 3.1) * 0.008
      }
      if (light.current) light.current.intensity = 2.4 * flicker
    }
  })

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* amber glass vessel */}
      <mesh>
        <cylinderGeometry args={[0.78, 0.72, 1.5, seg, 1, true]} />
        <meshPhysicalMaterial
          color="#B98A3A"
          transmission={0.86}
          thickness={0.32}
          roughness={0.13}
          ior={1.48}
          side={THREE.DoubleSide}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* base */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.05, seg]} />
        <meshPhysicalMaterial color="#8A6528" roughness={0.28} metalness={0.15} />
      </mesh>

      {/* gold rim */}
      <mesh position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.78, 0.016, 10, seg]} />
        <meshStandardMaterial color="#C9A227" metalness={1} roughness={0.22} />
      </mesh>

      {/* the quote, wrapped around the glass */}
      {quoteTex && (
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.792, 0.762, 0.46, seg, 1, true]} />
          <meshBasicMaterial
            map={quoteTex}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* wax */}
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.71, 0.68, 1.15, seg]} />
        <meshPhysicalMaterial
          color="#F2E7D2"
          roughness={0.7}
          transmission={0.32}
          thickness={0.5}
          ior={1.44}
        />
      </mesh>

      {/* melt pool */}
      <mesh position={[0, 0.455, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.02, seg]} />
        <meshPhysicalMaterial color="#EADFC4" roughness={0.18} transmission={0.5} thickness={0.2} />
      </mesh>

      {/* wick */}
      <mesh position={[0, 0.53, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.15, 6]} />
        <meshStandardMaterial color="#2b2118" roughness={0.9} />
      </mesh>

      {lit && (
        <>
          <group ref={flame} position={[0, 0.68, 0]}>
            <mesh>
              <sphereGeometry args={[0.05, 20, 20]} />
              <meshBasicMaterial color="#FFD9A0" toneMapped={false} />
            </mesh>
            <mesh scale={[1, 1.9, 1]} position={[0, 0.03, 0]}>
              <sphereGeometry args={[0.046, 20, 20]} />
              <meshBasicMaterial
                color="#FFB347"
                transparent
                opacity={0.75}
                blending={THREE.AdditiveBlending}
                toneMapped={false}
              />
            </mesh>
          </group>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial
              color="#E3C767"
              transparent
              opacity={0.26}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
              depthWrite={false}
            />
          </mesh>
          <pointLight ref={light} color="#FFB347" distance={5} decay={2} position={[0, 0.75, 0]} />
        </>
      )}
    </group>
  )
}

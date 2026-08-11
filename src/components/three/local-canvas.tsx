'use client'

import { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, PerspectiveCamera, AdaptiveDpr } from '@react-three/drei'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

export default function LocalCanvas({
  children,
  className = '',
  cameraZ = 4.2,
  preset = 'studio',
  shadows = true,
  transparent = true,
}: {
  children: React.ReactNode
  className?: string
  cameraZ?: number
  preset?: 'studio' | 'apartment' | 'city' | 'sunset' | 'night'
  shadows?: boolean
  transparent?: boolean
}) {
  const host = useRef<HTMLDivElement>(null)
  // Default TRUE — if IntersectionObserver never fires we still render.
  const [near, setNear] = useState(true)
  const { tier } = useDeviceTier()

  useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
      rootMargin: '600px 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={host} className={className}>
      {near && (
        <Canvas
          dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
          gl={{
            antialias: tier === 'high',
            alpha: transparent,
            powerPreference: 'high-performance',
            stencil: false,
          }}
          performance={{ min: 0.4 }}
          style={{ width: '100%', height: '100%' }}
        >
          <PerspectiveCamera makeDefault position={[0, 0.2, cameraZ]} fov={38} />
          <ambientLight intensity={0.55} />
          <spotLight position={[4, 6, 4]} angle={0.32} penumbra={1} intensity={2.2} />
          <directionalLight position={[-4, 2, -3]} intensity={0.75} color="#E3C767" />
          <Suspense fallback={null}>
            {children}
            <Environment preset={preset} resolution={tier === 'high' ? 256 : 128} />
          </Suspense>
          {shadows && (
            <ContactShadows
              position={[0, -1.4, 0]}
              opacity={0.32}
              scale={9}
              blur={2.6}
              far={3}
              frames={tier === 'high' ? Infinity : 1}
            />
          )}
          <AdaptiveDpr pixelated />
        </Canvas>
      )}
    </div>
  )
}

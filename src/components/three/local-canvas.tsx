'use client'

import { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, PerspectiveCamera, AdaptiveDpr } from '@react-three/drei'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

/** One canvas per section. Mounts only when close to the viewport and
 *  unmounts far away — so scrolling past a scene costs zero GPU. */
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
  const [near, setNear] = useState(false)
  const { tier } = useDeviceTier()

  useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === 'undefined') { setNear(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setNear(true) // once mounted, keep mounted for that page load
    }, { rootMargin: '800px 0px' })          // start loading well before it enters view
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={host} className={className}>
      {near ? (
        <Canvas
          dpr={tier === 'high' ? [1, 1.5] : [1, 1]} /* lower cap = faster first paint */
          gl={{
            antialias: tier === 'high',
            alpha: transparent,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          performance={{ min: 0.5 }}
          frameloop="always" /* renders only when scene changes — huge idle cost saving */
          style={{ width: '100%', height: '100%' }}
        >
          <PerspectiveCamera makeDefault position={[0, 0.2, cameraZ]} fov={38} />
          <ambientLight intensity={0.55} />
          <spotLight position={[4, 6, 4]} angle={0.32} penumbra={1} intensity={2} />
          <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#E3C767" />
          <Suspense fallback={null}>
            {children}
            <Environment preset={preset} resolution={tier === 'high' ? 128 : 64} />
          </Suspense>
          {shadows && (
            <ContactShadows
              position={[0, -1.4, 0]}
              opacity={0.28}
              scale={9}
              blur={2.4}
              far={3}
              frames={1} /* bake shadows once, not every frame */
            />
          )}
          <AdaptiveDpr pixelated />
        </Canvas>
      ) : (
        <div className="grid h-full w-full place-items-center">
          <div className="size-8 animate-pulse rounded-full bg-gold/20" />
        </div>
      )}
    </div>
  )
}

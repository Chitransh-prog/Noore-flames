'use client'

import { Canvas } from '@react-three/fiber'
import { View, Preload, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { usePathname } from 'next/navigation'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

/** Routes that host scroll-linked <ViewSlot> scenes. */
const SCENE_ROUTES = ['/', '/collections']

export default function CanvasRoot() {
  const pathname = usePathname()
  const { tier, ready } = useDeviceTier()

  const active = SCENE_ROUTES.some((r) => (r === '/' ? pathname === '/' : pathname.startsWith(r)))
  if (!active || !ready) return null

  return (
    <Canvas
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      className="!fixed !inset-0 !h-[100dvh] !w-screen"
      style={{ zIndex: 1, pointerEvents: 'none' }}
      dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
      gl={{
        antialias: tier === 'high',
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      performance={{ min: 0.4 }}
    >
      <View.Port />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Preload all />
    </Canvas>
  )
}

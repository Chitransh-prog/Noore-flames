'use client'

import dynamic from 'next/dynamic'
import { OrbitControls } from '@react-three/drei'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'
import type { ProductKind } from '@/lib/commerce/types'

const SceneShell = dynamic(() => import('@/components/three/scene-shell'), { ssr: false })
const ProductModel = dynamic(() => import('@/components/three/models/product-model'), { ssr: false })

export default function ProductViewer({
  kind,
  accent,
  quote,
  shape,
  modelUrl,
}: {
  kind: ProductKind
  accent?: string
  quote?: string
  shape?: 'jar' | 'bear' | 'sphere' | 'pillar'
  modelUrl?: string
}) {
  const { tier, reduced, ready } = useDeviceTier()
  if (!ready) return <div className="aspect-square w-full bg-parchment" />

  return (
    <div className="relative aspect-square w-full">
      <SceneShell cameraZ={kind === 'candle' ? 4.4 : 4}>
        <ProductModel
          kind={kind}
          accent={accent}
          quote={quote}
          shape={shape}
          modelUrl={modelUrl}
          tier={tier}
          autoRotate={!reduced}
        />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate={!reduced}
          autoRotateSpeed={0.7}
        />
      </SceneShell>
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 eyebrow">
        Drag to rotate
      </span>
    </div>
  )
}

'use client'

import { Suspense } from 'react'
import { useGLTF, Stage } from '@react-three/drei'
import PerfumeFlacon from './perfume-flacon'
import AttarVial from './attar-vial'
import CandleJar from './candle-jar'
import BearCandle from './bear-candle'
import type { Tier } from '@/lib/hooks/use-device-tier'
import type { ProductKind } from '@/lib/commerce/types'

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return (
    <Stage intensity={0.4} environment={null} adjustCamera={1.1}>
      <primitive object={scene} />
    </Stage>
  )
}

/**
 * Picks the right object for a product. A client-supplied .glb always wins;
 * otherwise we fall back to the procedural model for that kind, so every
 * product has something to show from day one.
 */
export default function ProductModel({
  kind,
  accent,
  quote,
  shape,
  modelUrl,
  tier = 'high',
  autoRotate = true,
}: {
  kind: ProductKind
  accent?: string
  quote?: string
  shape?: 'jar' | 'bear' | 'sphere' | 'pillar'
  modelUrl?: string
  tier?: Tier
  autoRotate?: boolean
}) {
  if (modelUrl) {
    return (
      <Suspense fallback={null}>
        <GlbModel url={modelUrl} />
      </Suspense>
    )
  }

  switch (kind) {
    case 'attar':
      return <AttarVial accent={accent ?? '#6B3A12'} tier={tier} autoRotate={autoRotate} />
    case 'candle':
      if (shape === 'bear') return <BearCandle tier={tier} autoRotate={autoRotate} />
      return <CandleJar quote={quote} tier={tier} autoRotate={autoRotate} />
    case 'perfume':
    default:
      return <PerfumeFlacon accent={accent} tier={tier} autoRotate={autoRotate} />
  }
}

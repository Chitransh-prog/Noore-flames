'use client'

import dynamic from 'next/dynamic'

const SceneShell = dynamic(() => import('@/components/three/scene-shell'), { ssr: false })
const PerfumeBottle = dynamic(() => import('@/components/three/perfume-bottle'), { ssr: false })

export default function Hero3D({ accent = '#C9A227' }: { accent?: string }) {
  return (
    <div className="absolute inset-0">
      <SceneShell cameraZ={4.4}>
        <PerfumeBottle accent={accent} />
      </SceneShell>
    </div>
  )
}

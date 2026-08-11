'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { useGLTF, OrbitControls, Stage } from '@react-three/drei'

const SceneShell = dynamic(() => import('@/components/three/scene-shell'), { ssr: false })
const PerfumeBottle = dynamic(() => import('@/components/three/perfume-bottle'), { ssr: false })
const CandleFlame = dynamic(() => import('@/components/three/candle-flame'), { ssr: false })

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return (
    <Stage intensity={0.4} environment={null} adjustCamera={1.1}>
      <primitive object={scene} />
    </Stage>
  )
}

export default function ProductViewer({
  modelUrl,
  accent = '#C9A227',
  isCandle = false,
}: {
  modelUrl?: string
  accent?: string
  isCandle?: boolean
}) {
  return (
    <div className="relative aspect-square w-full">
      <SceneShell cameraZ={4}>
        <Suspense fallback={null}>
          {modelUrl ? <GlbModel url={modelUrl} /> : <PerfumeBottle accent={accent} autoRotate={false} />}
          {isCandle && <CandleFlame position={[0, 0.9, 0]} />}
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate
          autoRotateSpeed={0.7}
        />
      </SceneShell>
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 eyebrow">
        Drag to rotate
      </span>
    </div>
  )
}

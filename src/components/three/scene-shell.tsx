'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'

export default function SceneShell({
  children,
  cameraZ = 4.2,
  shadows = true,
}: {
  children: React.ReactNode
  cameraZ?: number
  shadows?: boolean
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <PerspectiveCamera makeDefault position={[0, 0.2, cameraZ]} fov={38} />
      <ambientLight intensity={0.55} />
      <spotLight position={[4, 6, 4]} angle={0.3} penumbra={1} intensity={2.2} castShadow />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#E3C767" />
      <Suspense fallback={null}>
        {children}
        <Environment preset="studio" />
      </Suspense>
      {shadows && (
        <ContactShadows position={[0, -1.35, 0]} opacity={0.35} scale={9} blur={2.6} far={3} />
      )}
    </Canvas>
  )
}

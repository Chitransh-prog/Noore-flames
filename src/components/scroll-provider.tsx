'use client'

import dynamic from 'next/dynamic'
import { useSmoothScroll } from '@/lib/hooks/use-smooth-scroll'

// Safe here: this file is a Client Component, so ssr:false is permitted.
const CanvasRoot = dynamic(() => import('@/components/three/canvas-root'), {
  ssr: false,
})

export default function ScrollProvider({ children }: { children: React.ReactNode }) {
  useSmoothScroll()
  return (
    <>
      <CanvasRoot />
      {children}
    </>
  )
}

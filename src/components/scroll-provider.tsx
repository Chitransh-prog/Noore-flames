'use client'

import { useSmoothScroll } from '@/lib/hooks/use-smooth-scroll'
import { useThreePreload } from '@/lib/three-preload'

export default function ScrollProvider({ children }: { children: React.ReactNode }) {
  useSmoothScroll()
  useThreePreload()
  return <>{children}</>
}

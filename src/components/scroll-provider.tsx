'use client'

import { useSmoothScroll } from '@/lib/hooks/use-smooth-scroll'

export default function ScrollProvider({ children }: { children: React.ReactNode }) {
  useSmoothScroll()
  return <>{children}</>
}

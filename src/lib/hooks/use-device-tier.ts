'use client'

import { useEffect, useState } from 'react'

export type Tier = 'high' | 'low'

/**
 * Decides once, on mount, how expensive the 3D may be.
 * Transmission shaders cost a full extra render pass per frame — on a mid
 * Android that is the difference between 60fps and 18fps.
 */
export function useDeviceTier(): { tier: Tier; reduced: boolean; ready: boolean } {
  const [tier, setTier] = useState<Tier>('low')
  const [reduced, setReduced] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)

    const cores = navigator.hardwareConcurrency ?? 4
    const mem = (navigator as any).deviceMemory ?? 4
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const narrow = window.innerWidth < 768

    const capable = cores >= 6 && mem >= 4 && !(coarse && narrow)
    setTier(capable ? 'high' : 'low')
    setReady(true)

    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return { tier, reduced, ready }
}

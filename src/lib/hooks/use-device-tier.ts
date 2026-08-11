'use client'

import { useEffect, useState } from 'react'

export type Tier = 'high' | 'low'

/**
 * Starts at 'low' so the first paint is always safe, then upgrades.
 * `ready` reports that detection finished — it must NEVER gate whether
 * the canvas mounts, only which materials it uses.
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
    const isPhone = coarse && narrow

    // Desktops with 4 threads still handle transmission fine.
    // Only phones and genuinely weak machines drop to 'low'.
    setTier(!isPhone && cores >= 4 && mem >= 4 ? 'high' : 'low')
    setReady(true)

    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return { tier, reduced, ready }
}

'use client'

/**
 * Warm the drei asset cache during browser idle time.
 * By the time a section scrolls into view the .hdr environment textures
 * are already decoded and the canvas renders on its first paint.
 */
import { useEffect } from 'react'

export function useThreePreload() {
  useEffect(() => {
    const run = async () => {
      try {
        const drei = await import('@react-three/drei')
        // Pre-fetches the studio + apartment presets used across the site
        drei.useEnvironment.preload({ preset: 'studio' as any })
        drei.useEnvironment.preload({ preset: 'apartment' as any })
      } catch {
        /* drei preload API changes occasionally — silent fail is fine */
      }
    }
    if ('requestIdleCallback' in window) {
      const id = (window as any).requestIdleCallback(run, { timeout: 2000 })
      return () => (window as any).cancelIdleCallback?.(id)
    }
    const t = setTimeout(run, 1200)
    return () => clearTimeout(t)
  }, [])
}

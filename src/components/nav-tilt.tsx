'use client'

import { useRef, useEffect } from 'react'

/** Wraps the nav in a container that tilts a couple of degrees with the
 *  mouse. Adds "held glass" depth. Zero effect on touch devices. */
export default function NavTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      // range: ~ -1 to 1
      targetX = (e.clientX - cx) / (rect.width / 2)
      targetY = (e.clientY - cy) / (rect.height / 2)
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      el.style.transform = `perspective(1000px) rotateX(${-currentY * 1.2}deg) rotateY(${currentX * 1.2}deg)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} style={{ transformStyle: 'preserve-3d' }}>{children}</div>
}

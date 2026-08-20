'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const STORAGE_KEY = 'nef-gate-v3'

type Phase = 'closed' | 'mid' | 'open' | 'done'

const IMAGES: Record<Phase extends 'done' ? never : Phase, string> = {
  closed: '/gate-closed.webp',
  mid: '/gate-mid.webp',
  open: '/gate-open.webp',
} as any

// One smooth curve throughout — no competing eases per layer.
const EASE = [0.16, 1, 0.3, 1] as const

const TIMINGS: { phase: Phase; delay: number }[] = [
  { phase: 'mid', delay: 1100 },
  { phase: 'open', delay: 2400 },
  { phase: 'done', delay: 3900 },
]

export default function GateIntro() {
  const [phase, setPhase] = useState<Phase>('closed')
  const [visible, setVisible] = useState(false)
  const reduced = useReducedMotion()

  const dismiss = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    document.body.style.overflow = ''
    setVisible(false)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(STORAGE_KEY)) return
    if (reduced) return

    document.body.style.overflow = 'hidden'
    setVisible(true)

    const timers = TIMINGS.map(({ phase, delay }) =>
      setTimeout(() => {
        setPhase(phase)
        if (phase === 'done') {
          sessionStorage.setItem(STORAGE_KEY, '1')
          document.body.style.overflow = ''
          setTimeout(() => setVisible(false), 200)
        }
      }, delay),
    )

    return () => {
      timers.forEach(clearTimeout)
      document.body.style.overflow = ''
    }
  }, [reduced])

  if (!visible) return null

  return (
    <AnimatePresence>
      <motion.div
        key="gate-overlay"
        className="fixed inset-0 z-[200] overflow-hidden bg-charcoal"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        {/* One layer per image. Each carries its own gentle, slow scale —
            same motion doing double duty as both "hold" and "push forward",
            instead of a separate scale wrapper fighting the crossfade. */}
        {(['closed', 'mid', 'open'] as const).map((p, i) => (
          <motion.div
            key={p}
            className="absolute inset-0"
            initial={{ opacity: p === 'closed' ? 1 : 0, scale: 1 }}
            animate={{
              opacity:
                p === 'closed' ? (phase === 'closed' ? 1 : 0) :
                p === 'mid' ? (phase === 'mid' ? 1 : 0) :
                (phase === 'open' || phase === 'done' ? 1 : 0),
              scale: phase === p || (p === 'open' && phase === 'done') ? 1.05 : 1,
            }}
            transition={{
              opacity: { duration: 1.3, ease: EASE },
              scale: { duration: 3.5, ease: 'linear' },
            }}
          >
            <Image
              src={IMAGES[p]}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Single, restrained wordmark — matches the site's own thin italic
            serif treatment. No secondary "Est." cue competing for the eye. */}
        <motion.div
          className="absolute inset-x-0 bottom-[14vh] flex justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'closed' ? 1 : 0 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <p className="text-center text-[clamp(1.1rem,3.4vw,2rem)] font-light tracking-[0.22em] text-ivory/90">
            NOOR·E·<em className="italic text-gold">Flames</em>
          </p>
        </motion.div>

        {/* Minimal skip — text only, no border/blur box */}
        <button
          onClick={dismiss}
          className="absolute right-6 top-6 z-10 text-[11px] tracking-[0.2em] uppercase text-ivory/60 transition-colors hover:text-ivory"
        >
          Skip
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

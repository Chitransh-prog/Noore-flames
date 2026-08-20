'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const STORAGE_KEY = 'nef-gate-v2'

type Phase = 'closed' | 'mid' | 'open' | 'bloom' | 'done'

const IMAGES: Record<Exclude<Phase, 'bloom' | 'done'>, string> = {
  closed: '/gate-closed.webp',
  mid: '/gate-mid.webp',
  open: '/gate-open.webp',
}

const TIMINGS: { phase: Phase; delay: number }[] = [
  { phase: 'mid',   delay: 700  },
  { phase: 'open',  delay: 1500 },
  { phase: 'bloom', delay: 2400 },
  { phase: 'done',  delay: 3200 },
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
          setTimeout(() => setVisible(false), 100)
        }
      }, delay),
    )

    return () => {
      timers.forEach(clearTimeout)
      document.body.style.overflow = ''
    }
  }, [reduced])

  if (!visible) return null

  const bgPhase = (phase === 'bloom' || phase === 'done') ? 'open' : phase

  return (
    <AnimatePresence>
      <motion.div
        key="gate-overlay"
        className="fixed inset-0 z-[200] overflow-hidden bg-charcoal"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* Image layers — crossfade between phases */}
        {(['closed', 'mid', 'open'] as const).map((p) => (
          <motion.div
            key={p}
            className="absolute inset-0"
            initial={{ opacity: p === 'closed' ? 1 : 0 }}
            animate={{
              opacity:
                p === 'closed' ? (phase === 'closed' ? 1 : 0) :
                p === 'mid'    ? (phase === 'mid'    ? 1 : 0) :
                                  (['open', 'bloom'].includes(phase) ? 1 : 0),
            }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            <Image
              src={IMAGES[p]}
              alt=""
              fill
              priority={p === 'closed'}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Slow forward push — Ken-Burns-style scale increase across all phases */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: phase === 'closed' ? 1 : phase === 'mid' ? 1.06 : phase === 'open' ? 1.14 : 1.22 }}
          transition={{ duration: 2.6, ease: [0.2, 0, 0.2, 1] }}
          style={{ transformOrigin: 'center center' }}
        />

        {/* Dark vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_center,transparent_0%,rgba(10,8,6,0.55)_100%)]" />

        {/* Courtyard bloom — white light expands from centre as gate opens */}
        <AnimatePresence>
          {(phase === 'bloom' || phase === 'done') && (
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(240,223,204,0.95)_0%,rgba(201,162,39,0.3)_40%,transparent_70%)]"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 2.5 }}
              transition={{ duration: 0.9, ease: [0.2, 0, 0, 1] }}
            />
          )}
        </AnimatePresence>

        {/* Wordmark — fades in on closed, fades out on bloom */}
        <motion.div
          className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-[12vh]"
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: phase === 'closed' ? 1 : phase === 'bloom' || phase === 'done' ? 0 : 0.7,
            y: phase === 'closed' ? 0 : -8,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="display text-[clamp(1.4rem,5vw,3rem)] font-light tracking-[0.28em] text-ivory drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)]">
            NOOR<span className="text-gold">·</span>E<span className="text-gold">·</span>FLAMES
          </p>
          <p className="mt-2 text-[clamp(0.55rem,1.4vw,0.75rem)] tracking-[0.38em] uppercase text-ivory/70">
            Where Fragrance Meets Flames
          </p>
        </motion.div>

        {/* Scroll / enter cue */}
        <motion.div
          className="absolute inset-x-0 top-[10vh] flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'closed' ? 1 : 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-[clamp(0.5rem,1.1vw,0.65rem)] tracking-[0.36em] uppercase text-ivory/55">
            Est. New Delhi
          </p>
        </motion.div>

        {/* Skip */}
        <button
          onClick={dismiss}
          className="absolute right-5 top-5 z-10 rounded-full border border-ivory/25 bg-charcoal/40 px-4 py-2 text-[11px] tracking-[0.22em] uppercase text-ivory/80 backdrop-blur-sm transition-colors hover:border-ivory/60 hover:text-ivory"
        >
          Enter
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

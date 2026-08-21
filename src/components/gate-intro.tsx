'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

interface Props {
  videoUrl?: string
  wordmark?: string
  tagline?: string
  midText?: string
  endText?: string
}

/**
 * Palace gate intro — video autoplays at native speed.
 * Text reveals are timed to the video's progress.
 * When the video ends, a warm bloom dissolves to reveal the site.
 * Shows once per session.
 */
export default function GateIntro({
  videoUrl = '/gate.mp4',
  wordmark = 'NOOR·E·FLAMES',
  tagline = 'Where Fragrance Meets Flames',
  midText = 'Luxury inspired by nature. Crafted with passion.',
  endText = 'Remembered through fragrance',
}: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0) // 0 to 1
  const [blooming, setBlooming] = useState(false)
  const reduced = useReducedMotion()

  const dismiss = useCallback(() => {
    sessionStorage.setItem('nef-gate-v4', '1')
    document.body.style.overflow = ''
    setBlooming(true)
    setTimeout(() => setVisible(false), 900)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem('nef-gate-v4')) return
    if (reduced) return

    document.body.style.overflow = 'hidden'
    setVisible(true)

    return () => { document.body.style.overflow = '' }
  }, [reduced])

  // start playing once mounted
  useEffect(() => {
    if (!visible || !video.current) return
    video.current.play().catch(() => {})
  }, [visible])

  function onTimeUpdate() {
    const v = video.current
    if (!v || !v.duration) return
    setProgress(v.currentTime / v.duration)
  }

  function onEnded() {
    dismiss()
  }

  if (!visible) return null

  // text visibility based on video progress
  const showWordmark = progress < 0.35
  const showMid = progress >= 0.2 && progress < 0.65
  const showEnd = progress >= 0.55 && progress < 0.9

  const midParts = midText.split('. ').filter(Boolean)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="gate"
          className="fixed inset-0 z-[200] overflow-hidden bg-charcoal"
          initial={{ opacity: 1 }}
          animate={{ opacity: blooming ? 0 : 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          onAnimationComplete={() => { if (blooming) setVisible(false) }}
        >
          {/* video — fullscreen, autoplay */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: 1 + progress * 0.12 }}
            transition={{ duration: 0.3, ease: 'linear' }}
          >
            <video
              ref={video}
              src={videoUrl}
              muted
              playsInline
              preload="auto"
              onTimeUpdate={onTimeUpdate}
              onEnded={onEnded}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* vignette */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_center,transparent_0%,rgba(10,8,6,0.6)_100%)]"
            animate={{ opacity: progress > 0.7 ? 0.2 : 0.55 }}
            transition={{ duration: 1 }}
          />

          {/* LAYER 1 — wordmark over closed gate */}
          <AnimatePresence>
            {showWordmark && (
              <motion.div
                key="wordmark"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-[12vh] flex flex-col items-center"
              >
                <p className="display text-[clamp(1.4rem,5vw,3.2rem)] font-semibold tracking-[0.28em] text-ivory drop-shadow-[0_2px_24px_rgba(0,0,0,0.8)]">
                  {wordmark}
                </p>
                <div className="mt-4 h-px w-[clamp(60px,10vw,140px)] bg-gradient-to-r from-transparent via-gold-light to-transparent" />
                <p className="mt-3 font-light text-[clamp(0.5rem,1.2vw,0.72rem)] tracking-[0.4em] uppercase text-ivory/60">
                  {tagline}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LAYER 2 — as gate cracks open */}
          <AnimatePresence>
            {showMid && (
              <motion.div
                key="mid"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center"
              >
                <p className="eyebrow !text-gold-light">Est. New Delhi</p>
                <p className="display mt-3 max-w-lg px-6 text-center text-[clamp(1.3rem,3.5vw,2.4rem)] leading-[1.15] text-ivory drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
                  {midParts[0]}.
                  {midParts[1] && (
                    <><br /><span className="text-gold-light">{midParts[1]}.</span></>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LAYER 3 — gate fully open */}
          <AnimatePresence>
            {showEnd && (
              <motion.div
                key="end"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 bottom-[14vh] flex flex-col items-center gap-3"
              >
                <p className="display text-[clamp(1rem,2.6vw,1.8rem)] text-ivory drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]">
                  {endText}
                </p>
                <p className="font-light text-[clamp(0.48rem,1vw,0.62rem)] tracking-[0.38em] uppercase text-ivory/55">
                  Entering the experience
                </p>
                <motion.span
                  animate={{ y: [0, 8, 0], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-8 w-px bg-gradient-to-b from-ivory/60 to-transparent"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* BLOOM — warm light wash at the end */}
          <AnimatePresence>
            {(progress > 0.88 || blooming) && (
              <motion.div
                key="bloom"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 2 }}
                transition={{ duration: 1.2, ease: [0.2, 0, 0, 1] }}
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_center,rgba(245,240,232,0.98)_0%,rgba(232,223,207,0.95)_50%,rgba(196,168,130,0.4)_100%)]"
              />
            )}
          </AnimatePresence>

          {/* Skip */}
          <button
            onClick={dismiss}
            className="absolute right-5 top-5 z-10 rounded-full border border-ivory/25 bg-black/40 px-4 py-2 text-[11px] font-light tracking-[0.24em] uppercase text-ivory/80 backdrop-blur-sm transition-all hover:border-ivory/60 hover:text-ivory"
          >
            Enter
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

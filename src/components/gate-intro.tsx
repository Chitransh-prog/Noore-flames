'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const STORAGE_KEY = 'nef-gate-seen-v1'

/** Ornamental palace-gate intro. Shows once per browser, then never again. */
export default function GateIntro() {
  const [visible, setVisible] = useState(false)
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed')
  const reduced = useReducedMotion()

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (reduced) return
    if (sessionStorage.getItem(STORAGE_KEY)) return

    // gate the page from scrolling while it plays
    document.body.style.overflow = 'hidden'
    setVisible(true)

    const openTimer = setTimeout(() => setPhase('opening'), 500)
    const doneTimer = setTimeout(() => {
      setPhase('done')
      sessionStorage.setItem(STORAGE_KEY, '1')
      document.body.style.overflow = ''
      // unmount after fade completes
      setTimeout(() => setVisible(false), 600)
    }, 2400)

    return () => {
      clearTimeout(openTimer)
      clearTimeout(doneTimer)
      document.body.style.overflow = ''
    }
  }, [reduced])

  function skip() {
    sessionStorage.setItem(STORAGE_KEY, '1')
    document.body.style.overflow = ''
    setVisible(false)
  }

  if (!visible) return null

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex overflow-hidden"
      initial={{ opacity: 1 }}
      animate={phase === 'done' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      onAnimationComplete={() => phase === 'done' && setVisible(false)}
      aria-hidden="true"
    >
      {/* skip */}
      <button
        onClick={skip}
        className="absolute right-6 top-6 z-10 rounded-full border border-ivory/25 bg-charcoal/40 px-4 py-2 text-xs uppercase tracking-[0.24em] text-ivory backdrop-blur-sm transition-colors hover:border-ivory/60"
      >
        Enter
      </button>

      {/* LEFT panel — pivots on the left edge, swings outward */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={phase === 'opening' ? { rotateY: -95 } : { rotateY: 0 }}
        transition={{
          duration: 1.6,
          ease: [0.7, 0, 0.3, 1], // heavy start, decisive finish — like a real gate
        }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        className="relative flex h-full w-1/2 items-center justify-end bg-charcoal"
      >
        <GateHalf side="left" />
      </motion.div>

      {/* RIGHT panel */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={phase === 'opening' ? { rotateY: 95 } : { rotateY: 0 }}
        transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
        style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
        className="relative flex h-full w-1/2 items-center justify-start bg-charcoal"
      >
        <GateHalf side="right" />
      </motion.div>
    </motion.div>
  )
}

/** One half of the ornamental gate — SVG so it stays crisp at any width. */
function GateHalf({ side }: { side: 'left' | 'right' }) {
  const flip = side === 'right' ? -1 : 1
  return (
    <svg
      viewBox="0 0 400 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id={`grad-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1310" />
          <stop offset="50%" stopColor="#2a1e18" />
          <stop offset="100%" stopColor="#1a1310" />
        </linearGradient>
        <pattern id={`bg-${side}`} width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill={`url(#grad-${side})`} />
          {/* subtle damask */}
          <path d="M30 0 L60 30 L30 60 L0 30 Z" stroke="rgba(201,162,39,0.06)" strokeWidth="0.5" fill="none" />
        </pattern>
      </defs>

      {/* panel body */}
      <rect width="400" height="900" fill={`url(#bg-${side})`} />

      {/* thick border on the meeting edge — makes the split line feel solid */}
      <rect
        x={side === 'left' ? 395 : 0}
        y="0"
        width="5"
        height="900"
        fill="#C9A227"
        opacity="0.5"
      />

      {/* ornamental frame — inset from all edges */}
      <g transform={`translate(${side === 'right' ? 400 : 0} 0) scale(${flip} 1)`}>
        {/* Outer double frame */}
        <rect x="30" y="40" width="370" height="820" stroke="#C9A227" strokeWidth="1.2" opacity="0.7" fill="none" />
        <rect x="42" y="52" width="358" height="808" stroke="#C9A227" strokeWidth="0.5" opacity="0.4" fill="none" />

        {/* Arched top ornament — the palace touch */}
        <path
          d="M60 200 Q 200 100 340 200 L340 240 Q 200 140 60 240 Z"
          fill="none"
          stroke="#C9A227"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Central medallion — near the meeting edge */}
        <g transform="translate(340 450)">
          <circle r="50" stroke="#C9A227" strokeWidth="1" opacity="0.7" fill="none" />
          <circle r="40" stroke="#C9A227" strokeWidth="0.5" opacity="0.5" fill="none" />
          <circle r="4" fill="#C9A227" opacity="0.9" />
          {/* petals */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 -35 Q 8 -20 0 -8 Q -8 -20 0 -35 Z"
              transform={`rotate(${deg})`}
              fill="#C9A227"
              opacity="0.35"
            />
          ))}
        </g>

        {/* Corner flourishes */}
        {[
          { x: 55, y: 65 },
          { x: 55, y: 835 },
          { x: 345, y: 65 },
          { x: 345, y: 835 },
        ].map((pos, i) => (
          <g key={i} transform={`translate(${pos.x} ${pos.y})`}>
            <path
              d="M0 0 L 30 0 M 0 0 L 0 30 M 0 0 Q 15 5 22 20"
              stroke="#C9A227"
              strokeWidth="1"
              opacity="0.6"
              fill="none"
            />
          </g>
        ))}

        {/* Vertical vine — decorative */}
        <path
          d="M340 260 Q 320 350 340 440 Q 360 550 340 640 Q 320 730 340 810"
          stroke="#C9A227"
          strokeWidth="0.8"
          opacity="0.35"
          fill="none"
        />

        {/* Handle/knob on the meeting edge */}
        <circle cx="360" cy="500" r="8" fill="#C9A227" opacity="0.9" />
        <circle cx="360" cy="500" r="5" fill="#1a1310" />
      </g>

      {/* Wordmark half — the "NOOR·E·" side sits on the left panel, "FLAMES" on the right.
          Cropped so together they read as one line when the gate is closed. */}
      <g transform={`translate(${side === 'left' ? 260 : 140} 450)`}>
        <text
          x="0"
          y="0"
          fill="#F0DFCC"
          fontFamily="Cormorant Garamond, serif"
          fontSize="34"
          fontWeight="300"
          letterSpacing="8"
          textAnchor={side === 'left' ? 'end' : 'start'}
        >
          {side === 'left' ? 'NOOR·E·' : 'FLAMES'}
        </text>
      </g>
    </svg>
  )
}

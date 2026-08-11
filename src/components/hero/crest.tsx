'use client'

import { motion, type Variants } from 'framer-motion'

// Must be a 4-tuple, not number[] — framer-motion's Easing type requires it.
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay: 0.2 + i * 0.15, duration: 1.4, ease: EASE },
      opacity: { delay: 0.2 + i * 0.15, duration: 0.4 },
    },
  }),
}

/**
 * NE monogram + flame ornament. Inline SVG so it strokes itself on entry
 * and stays crisp at any size — no image request in the LCP path.
 */
export default function Crest({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      initial="hidden"
      animate="show"
      aria-hidden="true"
    >
      <motion.circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.6" opacity="0.5" variants={draw} custom={0} />
      <motion.circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="0.4" opacity="0.3" variants={draw} custom={0.4} />

      {[0, 90, 180, 270].map((deg, i) => (
        <motion.path
          key={deg}
          d="M60 12 L63 19 L60 24 L57 19 Z"
          stroke="currentColor" strokeWidth="0.7" fill="none"
          transform={`rotate(${deg} 60 60)`}
          variants={draw} custom={1 + i * 0.1}
        />
      ))}

      <motion.path d="M42 74 V46 L64 74 V46" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" variants={draw} custom={1.6} />
      <motion.path d="M78 46 H92 M78 46 V74 M78 60 H88 M78 74 H92" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" variants={draw} custom={2} />
      <motion.path d="M71 40 V80" stroke="currentColor" strokeWidth="0.5" opacity="0.6" variants={draw} custom={2.3} />
      <motion.path d="M60 86 C56 90 55 94 57 97 C58 95 59 94 60 93 C61 95 63 96 63 98 C66 95 64 90 60 86 Z" stroke="currentColor" strokeWidth="0.8" fill="none" variants={draw} custom={2.6} />
    </motion.svg>
  )
}

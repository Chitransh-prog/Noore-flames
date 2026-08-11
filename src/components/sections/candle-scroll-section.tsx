'use client'

import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import ViewSlot from '@/components/three/view-slot'
import CandleScrollScene from '@/components/three/candle-scroll-scene'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

export default function CandleScrollSection() {
  const section = useRef<HTMLElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const { tier, reduced, ready } = useDeviceTier()

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start end', 'end start'],
  })

  // page warms as the wick catches
  const bg = useTransform(
    scrollYProgress,
    [0, 0.35, 0.85, 1],
    ['#15130F', '#1d1812', '#1d1812', '#15130F'],
  )
  const quoteOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.9, 1], [0, 1, 1, 0])
  const quoteY = useTransform(scrollYProgress, [0.3, 0.55], [24, 0])

  return (
    <motion.section
      ref={section}
      style={{ backgroundColor: bg }}
      className="relative min-h-[220vh] text-ivory md:min-h-[260vh]"
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col items-center justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-6 text-center">
          <p className="eyebrow text-gold">Handpoured Candles</p>
          <h2 className="mt-3 text-fluid-3xl">More than a candle</h2>
        </div>

        <ViewSlot ref={slot} className="mt-6 h-[46vh] w-full max-w-2xl md:h-[52vh]">
          {ready && <CandleScrollScene progress={scrollYProgress} tier={tier} reduced={reduced} />}
        </ViewSlot>

        <motion.blockquote
          style={{ opacity: quoteOpacity, y: quoteY }}
          className="display mx-auto mt-6 max-w-lg px-6 text-fluid-xl leading-snug text-ivory/85"
        >
          &ldquo;Some memories don&rsquo;t fade. They just wait to be lit again.&rdquo;
        </motion.blockquote>
      </div>
    </motion.section>
  )
}

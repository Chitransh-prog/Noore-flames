'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroMedia from './hero-media'
import Crest from './crest'
import LocalCanvas from '@/components/three/local-canvas'
import HeroFloatScene from '@/components/three/hero-float-scene'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'
import type { HeroSlide } from '@/lib/commerce'

const WORDMARK = 'NOOR-E-FLAMES'

export default function CinematicHero({
  slides,
  tagline = 'Where Fragrance Meets',
  accent = 'Flames',
}: {
  slides: HeroSlide[]
  tagline?: string
  accent?: string
}) {
  const section = useRef<HTMLElement>(null)
  const { tier, reduced } = useDeviceTier()

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])

  return (
    <section
      ref={section}
      className="relative flex h-[100dvh] min-h-[600px] items-center justify-center overflow-hidden bg-charcoal text-ivory"
    >
      {/* layer 0 — cinematic plate */}
      <HeroMedia slides={slides} />

      {/* layer 1 — floating objects */}
      <LocalCanvas
        className="pointer-events-none absolute inset-0 z-[5]"
        cameraZ={6.2}
        preset="night"
        shadows={false}
      >
        <HeroFloatScene tier={tier} reduced={reduced} scroll={scrollYProgress} />
      </LocalCanvas>

      {/* layer 2 — scrim so the type stays legible over the glass */}
      <div className="pointer-events-none absolute inset-0 z-[8] bg-[radial-gradient(ellipse_60%_50%_at_center,rgba(10,8,6,0.62)_0%,transparent_75%)]" />

      {/* layer 3 — type */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 flex flex-col items-center px-6 text-center"
      >
        <Crest className="w-[clamp(58px,9vw,104px)] text-gold-light/85" />

        <h1 className="sr-only">Noor-e-Flames — Where Fragrance Meets Flames</h1>

        <p
          aria-hidden="true"
          className="display mt-[clamp(1rem,2.4vw,2rem)] flex flex-wrap justify-center
                     text-[clamp(1.55rem,6.2vw,4.4rem)] font-light leading-none
                     tracking-[0.24em] drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:tracking-[0.32em]"
        >
          {WORDMARK.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: '55%' }}
              animate={{ opacity: char === '-' ? 0.45 : 1, y: '0%' }}
              transition={{ delay: 0.75 + i * 0.045, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={char === '-' ? 'text-gold' : undefined}
            >
              {char}
            </motion.span>
          ))}
        </p>

        <motion.div
          className="mt-[clamp(1.1rem,2.6vw,2rem)] h-px w-[clamp(70px,12vw,150px)] bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          className="display mt-[clamp(0.9rem,2vw,1.6rem)] text-[clamp(1.05rem,2.6vw,1.9rem)]
                     font-light text-ivory/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
        >
          {tagline} <em className="italic font-normal text-gold-light">{accent}</em>
        </motion.p>

        <motion.div
          className="mt-[clamp(1.8rem,4vw,3rem)] flex flex-col items-center gap-3 sm:flex-row sm:gap-5"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.9 }}
        >
          <Link
            href="/collections/perfumes"
            className="group relative overflow-hidden border border-gold/45 px-9 py-4
                       backdrop-blur-[2px] transition-colors duration-500 hover:border-gold"
          >
            <span className="eyebrow relative z-10 !text-ivory transition-colors duration-500 group-hover:!text-charcoal">
              Explore the Collection
            </span>
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
          </Link>
          <Link
            href="/collections/candles"
            className="eyebrow border-b border-gold/40 pb-1 !text-ivory/75 hover:!text-gold"
          >
            The Candles
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 9, 0], opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="eyebrow !text-ivory/55">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}

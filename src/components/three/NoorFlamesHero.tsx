'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import LocalCanvas from './local-canvas'
import FragranceScene from './FragranceScene'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'
import { ArrowDown, Sparkles } from 'lucide-react'

export default function NoorFlamesHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { tier } = useDeviceTier()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] w-full overflow-hidden bg-[#12100E] text-[#F7F4EE]"
    >
      {/* Background Soft Atmospheric Glow & Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(200,174,122,0.15)_0%,rgba(18,16,14,0.95)_100%)] z-0" />
      <div className="pointer-events-none absolute inset-0 opacity-20 bg-[repeating-conic-gradient(rgba(212,170,80,0.04)_0%_25%,transparent_0%_50%)_0_0/80px_80px] z-0" />

      {/* 3D WebGL Canvas Layer */}
      {mounted && !reduced && (
        <motion.div style={{ opacity: canvasOpacity }} className="absolute inset-0 z-10">
          <LocalCanvas
            className="h-full w-full"
            cameraZ={5.2}
            preset="sunset"
            shadows={tier === 'high'}
            transparent
          >
            <FragranceScene progress={scrollYProgress} tier={tier} />
          </LocalCanvas>
        </motion.div>
      )}

      {/* Mobile / Fallback Ambient Imagery when WebGL is reduced */}
      {(!mounted || reduced) && (
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(168,106,42,0.25)_0%,rgba(24,23,22,0.95)_75%)] flex items-center justify-center">
          <div className="h-72 w-72 rounded-full bg-gold/10 blur-3xl animate-pulse" />
        </div>
      )}

      {/* DOM Editorial Typography Overlay (Stays Crisp & Accessible over 3D) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto flex min-h-[100vh] max-w-6xl flex-col items-center justify-center px-4 pt-28 sm:px-6 sm:pt-24 pb-16 text-center"
      >
        {/* Brand Crest / Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          <span className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#C8AE7A]" />
          <span className="eyebrow !text-[#C8AE7A] tracking-[0.25em] sm:tracking-[0.38em] text-[10px] sm:text-xs">
            NOOR-E-FLAMES
          </span>
          <span className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#C8AE7A]" />
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-4 sm:mt-6 text-[clamp(2.2rem,7.5vw,7.2rem)] leading-[0.95] tracking-tight text-[#F7F4EE] drop-shadow-2xl"
        >
          WHERE FRAGRANCE <br />
          <span className="italic text-[#D4AA50] font-normal">MEETS FLAMES</span>
        </motion.h1>

        {/* Supporting Brand Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-5 sm:mt-8 max-w-2xl text-[clamp(0.88rem,1.4vw,1.25rem)] font-light leading-relaxed text-[#F7F4EE]/75 px-2"
        >
          Fragrance crafted into memory. Discover an atmospheric collection of artisanal perfumes,
          traditional attars and handcrafted candles, created to turn everyday moments into lasting memories.
        </motion.p>

        {/* Calls to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5 w-full sm:w-auto"
        >
          <Link
            href="/shop"
            className="group relative inline-flex w-full sm:w-auto justify-center items-center gap-2 overflow-hidden rounded-full bg-[#C8AE7A] px-6 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.24em] text-[#181716] uppercase transition-all duration-300 hover:bg-[#D4AA50] hover:shadow-[0_0_25px_rgba(200,174,122,0.4)]"
          >
            <Sparkles className="size-4 text-[#181716] transition-transform group-hover:rotate-12" />
            <span>SHOP COLLECTION</span>
          </Link>

          <Link
            href="/about"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#FCFBF8]/25 bg-[#181716]/40 backdrop-blur-md px-6 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.24em] text-[#F7F4EE] uppercase transition-all duration-300 hover:border-[#C8AE7A] hover:bg-[#181716]/70 hover:text-[#C8AE7A]"
          >
            <span>DISCOVER OUR STORY</span>
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="absolute bottom-8 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[#F7F4EE]/50"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="size-4 text-[#C8AE7A]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

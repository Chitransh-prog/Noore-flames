'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import Crest from './crest'
import type { HeroSlide } from '@/lib/commerce'

const HOLD = 6000 // ms per slide
const FADE = 1.4  // seconds

/** Ken-Burns direction map — subtle scale/pan while a slide is held. */
const MOTION = {
  in:    { from: { scale: 1.0, x: '0%' }, to: { scale: 1.10, x: '0%' } },
  out:   { from: { scale: 1.10, x: '0%' }, to: { scale: 1.0, x: '0%' } },
  left:  { from: { scale: 1.08, x: '2%' }, to: { scale: 1.08, x: '-2%' } },
  right: { from: { scale: 1.08, x: '-2%' }, to: { scale: 1.08, x: '2%' } },
} as const

export default function SimpleHero({
  slides,
  headline = 'Where Fragrance Meets',
  accent = 'Flames',
}: {
  slides: HeroSlide[]
  headline?: string
  accent?: string
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()

  const count = slides.length
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])

  // auto-advance
  useEffect(() => {
    if (count < 2 || paused || reduced) return
    const id = setInterval(next, HOLD)
    return () => clearInterval(id)
  }, [count, paused, reduced, next])

  // pause when the tab is hidden — otherwise it burns through slides in the background
  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // arrow-key navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  // fallback if no slides yet
  if (!count) {
    return (
      <section className="relative flex h-[100dvh] min-h-[560px] items-center justify-center overflow-hidden bg-charcoal text-ivory">
        <div className="relative z-10 px-6 text-center">
          <Crest className="mx-auto w-[clamp(58px,9vw,104px)] text-gold-light/85" />
          <h1 className="display mt-6 text-fluid-3xl tracking-[0.24em]">
            NOOR<span className="text-gold">·</span>E<span className="text-gold">·</span>FLAMES
          </h1>
          <p className="display mt-4 text-fluid-lg italic text-ivory/75">
            {headline} <span className="text-gold-light">{accent}</span>
          </p>
        </div>
      </section>
    )
  }

  const slide = slides[index]
  const kb = MOTION[slide.focal ?? 'in']

  return (
    <section
      className="relative flex h-[100dvh] min-h-[560px] items-center justify-center overflow-hidden bg-charcoal text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* image stack — one at a time, cross-faded */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide._id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE, ease: 'easeInOut' }}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduced ? false : kb.from}
            animate={reduced ? undefined : kb.to}
            transition={{ duration: HOLD / 1000 + 2, ease: 'linear' }}
          >
            <Image
              src={urlFor(slide.image).width(2400).quality(82).url()}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* scrim — vignette + bottom fade, so text always has contrast */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_center,rgba(10,8,6,0.55)_0%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-charcoal/70 to-transparent" />

      {/* copy */}
      <motion.div
        key={`copy-${slide._id}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <Crest className="w-[clamp(58px,9vw,104px)] text-gold-light/85" />

        <h1 className="sr-only">Noor-e-Flames — {headline} {accent}</h1>

        <p
          aria-hidden="true"
          className="display mt-[clamp(1rem,2.4vw,2rem)] text-[clamp(1.55rem,6.2vw,4.4rem)]
                     font-light leading-none tracking-[0.24em] sm:tracking-[0.32em]
                     drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]"
        >
          NOOR<span className="text-gold">·</span>E<span className="text-gold">·</span>FLAMES
        </p>

        <div className="mt-[clamp(1.1rem,2.6vw,2rem)] h-px w-[clamp(70px,12vw,150px)] bg-gradient-to-r from-transparent via-gold to-transparent" />

        <p className="display mt-[clamp(0.9rem,2vw,1.6rem)] text-[clamp(1.05rem,2.6vw,1.9rem)]
                      font-light text-ivory/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]">
          {headline} <em className="italic font-normal text-gold-light">{accent}</em>
        </p>

        <div className="mt-[clamp(1.8rem,4vw,3rem)] flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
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
          <Link href="/collections/candles" className="eyebrow border-b border-gold/40 pb-1 !text-ivory/75 hover:!text-gold">
            The Candles
          </Link>
        </div>
      </motion.div>

      {/* arrows — hidden on touch, since the swipe would fight page scroll */}
      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-ivory/25 bg-charcoal/30 p-3 backdrop-blur-sm transition-colors hover:border-gold hover:bg-charcoal/50 md:block"
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-ivory/25 bg-charcoal/30 p-3 backdrop-blur-sm transition-colors hover:border-gold hover:bg-charcoal/50 md:block"
          >
            <ChevronRight className="size-5" strokeWidth={1.5} />
          </button>
        </>
      )}

      {/* dots + progress track */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s._id}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              className="group h-1 w-10 overflow-hidden bg-ivory/20"
            >
              <span
                className={`block h-full bg-gold transition-transform duration-100 ease-linear ${
                  i === index && !paused && !reduced
                    ? 'origin-left animate-[grow_6000ms_linear]'
                    : i < index
                      ? 'w-full'
                      : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>
      )}

      <style>{`
        @keyframes grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }
      `}</style>
    </section>
  )
}

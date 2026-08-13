'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { urlFor } from '@/lib/sanity/image'
import type { HeroSlide } from '@/lib/commerce'

const HOLD = 6000

export default function SplitHero({
  slides,
  eyebrow = 'The Signature Collection',
  headline = 'Refined elegance,',
  headlineAccent = 'lasting legacy.',
  copy = 'Elevate your senses with our curated collection of luxury perfumes, attars and hand-poured candles — crafted to leave a lasting impression.',
}: {
  slides: HeroSlide[]
  eyebrow?: string
  headline?: string
  headlineAccent?: string
  copy?: string
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const count = slides.length

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])

  useEffect(() => {
    if (count < 2 || paused || reduced) return
    const id = setInterval(next, HOLD)
    return () => clearInterval(id)
  }, [count, paused, reduced, next])

  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <section
      className="relative grid min-h-[100dvh] grid-cols-1 overflow-hidden lg:grid-cols-[3fr_2fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* left — the image */}
      <div className="relative min-h-[60vh] overflow-hidden bg-charcoal lg:min-h-full">
        <AnimatePresence mode="sync">
          {count > 0 && (
            <motion.div
              key={slides[index]._id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1.06 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1.2, ease: 'easeInOut' } }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={reduced ? undefined : { scale: 1.08 }}
                transition={{ duration: HOLD / 1000 + 2, ease: 'linear' }}
              >
                <Image
                  src={urlFor(slides[index].image).width(1800).quality(85).url()}
                  alt=""
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* readability scrim on the image — heavier on mobile where copy overlays it */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-charcoal/45 lg:via-transparent lg:to-transparent" />

        {/* mobile-only copy overlay — desktop uses the right column */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-ivory lg:hidden">
          <p className="eyebrow !text-ivory/75">{eyebrow}</p>
          <h1 className="display mt-3 text-fluid-3xl leading-[1.05]">
            {headline}<br />
            <em className="italic font-normal text-gold-light">{headlineAccent}</em>
          </h1>
          <Link
            href="/collections/perfumes"
            className="mt-6 inline-block bg-ivory px-8 py-3 text-charcoal transition-colors hover:bg-gold"
          >
            <span className="eyebrow !text-charcoal">Shop the Collection</span>
          </Link>
        </div>

        {/* dot indicators */}
        {count > 1 && (
          <div className="absolute bottom-6 right-6 z-10 hidden gap-2 lg:flex">
            {slides.map((s, i) => (
              <button
                key={s._id}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 w-8 transition-all ${
                  i === index ? 'bg-gold' : 'bg-ivory/35 hover:bg-ivory/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* right — the copy (desktop) */}
      <div className="hidden items-center bg-ivory px-10 py-16 lg:flex xl:px-16">
        <div className="max-w-lg">
          <p className="eyebrow">{eyebrow}</p>

          <motion.h1
            key={`h-${index}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-5 text-[clamp(2.4rem,3.6vw,3.6rem)] leading-[1.02]"
          >
            {headline}<br />
            <em className="italic font-normal text-gold-deep">{headlineAccent}</em>
          </motion.h1>

          <p className="mt-7 max-w-md leading-relaxed text-smoke">{copy}</p>

          <div className="mt-10 flex items-center gap-6">
            <Link
              href="/collections/perfumes"
              className="group relative overflow-hidden border border-charcoal px-9 py-4 transition-colors hover:border-gold"
            >
              <span className="eyebrow relative z-10 transition-colors duration-500 group-hover:!text-ivory">
                Shop the Collection
              </span>
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-charcoal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
            </Link>
            <Link href="/about" className="eyebrow border-b border-gold pb-1">
              Our Story
            </Link>
          </div>

          <div className="mt-14 flex gap-8 border-t border-charcoal/15 pt-8">
            <Stat n="12" label="Signature scents" />
            <Stat n="100%" label="Natural oils" />
            <Stat n="New Delhi" label="Hand-poured" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="display text-fluid-xl text-gold-deep">{n}</p>
      <p className="eyebrow mt-1">{label}</p>
    </div>
  )
}

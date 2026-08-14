'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, useCallback, Fragment } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { HeroSlide } from '@/lib/commerce'
import { cn } from '@/lib/utils'

/** Wrap *asterisked* words in italic cream. */
function renderHeadline(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className="italic text-[color:var(--warm-cream)]">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

const POSITION_CLASSES = {
  left: 'items-center justify-start text-left',
  center: 'items-center justify-center text-center',
  right: 'items-center justify-end text-right',
} as const

export default function WarmHero({ slides = [] }: { slides?: HeroSlide[] }) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const primary = slides[index]

  const next = useCallback(
    () => setIndex((i) => (i + 1) % Math.max(slides.length, 1)),
    [slides.length],
  )
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % Math.max(slides.length, 1)),
    [slides.length],
  )

  useEffect(() => {
    if (slides.length < 2 || reduced) return
    const id = setInterval(next, 8000)
    return () => clearInterval(id)
  }, [slides.length, reduced, next])

  if (!primary?.backgroundImage) {
    return (
      <section className="hero-warm relative flex min-h-[80vh] items-center justify-center bg-[color:var(--warm-terra)] pt-28 text-[color:var(--warm-text)]">
        <div className="max-w-md px-6 text-center">
          <p className="display text-2xl">Add a hero slide in the Studio</p>
          <p className="mt-3 text-sm opacity-70">
            /studio → New → Hero Slide. Upload a background image, write a headline, publish.
          </p>
        </div>
      </section>
    )
  }

  const overlay = (primary.overlayOpacity ?? 35) / 100
  const position = POSITION_CLASSES[primary.textPosition ?? 'left']

  return (
    <section className="hero-warm relative isolate overflow-hidden bg-charcoal px-3 pt-24 sm:px-6 sm:pt-28">
      <div
        className="relative overflow-hidden rounded-2xl text-[color:var(--warm-text)]"
        style={{ minHeight: 'clamp(560px, 82vh, 900px)' }}
      >
        {/* full-bleed background — cross-fades between slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={primary._id + '-bg'}
            initial={reduced ? {} : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? {} : { opacity: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={urlFor(primary.backgroundImage).width(2400).quality(82).url()}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* dark overlay for text contrast — value comes from CMS */}
        <div
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: overlay }}
        />
        {/* gradient at the bottom keeps the CTA area legible over busy photos */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

        {/* copy */}
        <div className={cn('relative z-10 flex h-full min-h-[inherit] px-6 sm:px-12 md:px-16', position)}>
          <div className={cn(
            'flex max-w-2xl flex-col py-24',
            primary.textPosition === 'center' && 'items-center',
            primary.textPosition === 'right' && 'items-end',
          )}>
            <AnimatePresence mode="wait">
              <motion.div
                key={primary._id + '-txt'}
                initial={reduced ? {} : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, y: -16 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  primary.textPosition === 'center' && 'text-center',
                  primary.textPosition === 'right' && 'text-right',
                )}
              >
                {primary.eyebrow && (
                  <p className="eyebrow !text-[color:var(--warm-cream)] drop-shadow">
                    {primary.eyebrow}
                  </p>
                )}

                <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.8rem)] font-light leading-[1.05] drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">
                  {renderHeadline(primary.headline)}
                </h1>

                {primary.tagline && (
                  <p className="mt-6 max-w-md text-fluid-base leading-relaxed text-[color:var(--warm-text)]/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">
                    {primary.tagline}
                  </p>
                )}

                <div className={cn(
                  'mt-8 flex flex-wrap items-center gap-4',
                  primary.textPosition === 'center' && 'justify-center',
                  primary.textPosition === 'right' && 'justify-end',
                )}>
                  <Link
                    href={primary.ctaLink}
                    className="rounded-md bg-[color:var(--warm-cream)] px-7 py-3.5 text-sm font-medium text-[color:var(--warm-charcoal)] transition-transform hover:-translate-y-0.5"
                  >
                    {primary.ctaText ?? 'Shop Now'}
                  </Link>
                  {primary.secondaryLink && (
                    <Link
                      href={primary.secondaryLink}
                      className="text-sm text-[color:var(--warm-text)]/90 underline-offset-4 hover:underline"
                    >
                      {primary.secondaryLinkText ?? 'Learn more'}
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* controls */}
        {slides.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 grid size-11 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/40 md:grid"
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 grid size-11 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/40 md:grid"
            >
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>

            {/* pagination dots — bottom centre */}
            <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s._id}
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    'h-1 transition-all',
                    i === index ? 'w-10 bg-[color:var(--warm-cream)]' : 'w-6 bg-white/40 hover:bg-white/70',
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

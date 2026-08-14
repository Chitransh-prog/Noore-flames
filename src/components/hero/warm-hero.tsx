'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, useCallback, Fragment } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { HeroSlide } from '@/lib/commerce'

/** Render *asterisked* words as italic cream. */
function renderHeadline(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className="italic text-[color:var(--warm-cream)]">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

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

  if (!primary) {
    return (
      <section className="hero-warm relative flex min-h-[80vh] items-center justify-center bg-[color:var(--warm-terra)] pt-28 text-[color:var(--warm-text)]">
        <div className="max-w-md px-6 text-center">
          <p className="display text-2xl">Add a hero slide in the Studio</p>
          <p className="mt-3 text-sm opacity-70">
            /studio → New → Hero Slide. Upload an image, set headline and CTA, publish.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="hero-warm relative isolate overflow-hidden bg-[color:var(--warm-terra)] px-3 pt-24 sm:px-6 sm:pt-28">
      <div
        className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_35%,#D89675_0%,#B8654A_45%,#8B4A38_100%)] text-[color:var(--warm-text)]"
        style={{ minHeight: 'clamp(560px, 82vh, 900px)' }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay [background:repeating-linear-gradient(115deg,transparent_0_120px,rgba(255,240,220,0.06)_120px_121px)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

        <div className="relative z-10 mx-3 mt-6 grid gap-8 px-2 pb-24 sm:mx-6 sm:mt-10 sm:pb-24 lg:grid-cols-[1fr_1.15fr_1fr] lg:items-center">
          <div className="max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={primary._id + '-h'}
                initial={reduced ? {} : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {primary.eyebrow && (
                  <p className="eyebrow !text-[color:var(--warm-cream)]">
                    {primary.eyebrow}
                  </p>
                )}
                <h1 className="display mt-3 text-[clamp(2.6rem,6.5vw,4.8rem)] font-light leading-[1.02]">
                  {primary.headline ? renderHeadline(primary.headline) : (
                    <>Evoke Every<br />Emotion with<br />
                    <em className="italic text-[color:var(--warm-cream)]">Fragrance</em>
                    </>
                  )}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative mx-auto h-[380px] w-full max-w-md sm:h-[460px] lg:h-[520px]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={primary._id + '-a'}
                initial={reduced ? {} : { opacity: 0, x: -40, rotate: -18 }}
                animate={{ opacity: 1, x: 0, rotate: -12 }}
                exit={reduced ? {} : { opacity: 0, x: 40, rotate: -6 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-start"
              >
                <div className="relative h-full w-[70%] drop-shadow-[0_25px_40px_rgba(0,0,0,0.4)]">
                  <Image
                    src={urlFor(primary.productImage).width(900).url()}
                    alt={primary.productName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="object-contain"
                  />
                </div>
              </motion.div>
              {primary.secondaryImage && (
                <motion.div
                  key={primary._id + '-b'}
                  initial={reduced ? {} : { opacity: 0, x: 40, rotate: 20 }}
                  animate={{ opacity: 1, x: 0, rotate: 14 }}
                  exit={reduced ? {} : { opacity: 0, x: -40, rotate: 8 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex translate-y-16 items-center justify-end"
                >
                  <div className="relative h-[85%] w-[60%] drop-shadow-[0_25px_40px_rgba(0,0,0,0.4)]">
                    <Image
                      src={urlFor(primary.secondaryImage).width(700).url()}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="max-w-sm lg:ml-auto lg:text-right">
            <AnimatePresence mode="wait">
              <motion.div
                key={primary._id + '-r'}
                initial={reduced ? {} : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {primary.price && (
                  <p className="display text-4xl tnum text-[color:var(--warm-cream)]">
                    {primary.price}
                  </p>
                )}
                <p className="mt-2 text-sm text-[color:var(--warm-muted)]">
                  {primary.productName}
                </p>

                {slides.length > 1 && (
                  <div className="mt-4 flex items-center gap-4 lg:justify-end">
                    <button
                      onClick={prev}
                      aria-label="Previous"
                      className="grid size-9 place-items-center rounded-full border border-[color:var(--warm-line)] transition-colors hover:border-[color:var(--warm-cream)]"
                    >
                      <ChevronLeft className="size-4" strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={next}
                      aria-label="Next"
                      className="grid size-9 place-items-center rounded-full border border-[color:var(--warm-line)] transition-colors hover:border-[color:var(--warm-cream)]"
                    >
                      <ChevronRight className="size-4" strokeWidth={1.5} />
                    </button>
                  </div>
                )}

                {primary.tagline && (
                  <p className="mt-8 text-sm leading-relaxed text-[color:var(--warm-muted)]">
                    {primary.tagline}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4 lg:justify-end">
                  <Link
                    href={primary.ctaLink}
                    className="rounded-md bg-[color:var(--warm-cream)] px-6 py-3 text-sm font-medium text-[color:var(--warm-charcoal)] transition-transform hover:-translate-y-0.5"
                  >
                    {primary.ctaText ?? 'Shop Now'}
                  </Link>
                  {primary.secondaryLink && (
                    <Link
                      href={primary.secondaryLink}
                      className="text-sm text-[color:var(--warm-text)]/80 underline-offset-4 hover:underline"
                    >
                      {primary.secondaryLinkText ?? 'View collection'}
                    </Link>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="mt-6 flex gap-2 lg:justify-end">
                    {slides.map((s, i) => (
                      <button
                        key={s._id}
                        onClick={() => setIndex(i)}
                        aria-label={`Slide ${i + 1}`}
                        aria-current={i === index}
                        className={`h-1 w-8 transition-colors ${
                          i === index
                            ? 'bg-[color:var(--warm-cream)]'
                            : 'bg-[color:var(--warm-line)] hover:bg-[color:var(--warm-cream)]/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

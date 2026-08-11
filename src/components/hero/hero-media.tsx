'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { urlFor } from '@/lib/sanity/image'
import type { HeroSlide } from '@/lib/commerce'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

const HOLD = 6200 // ms per slide

const KEN_BURNS = {
  in:    { from: { scale: 1.0, x: '0%' }, to: { scale: 1.14, x: '0%' } },
  out:   { from: { scale: 1.14, x: '0%' }, to: { scale: 1.0, x: '0%' } },
  left:  { from: { scale: 1.1, x: '2%' }, to: { scale: 1.1, x: '-2%' } },
  right: { from: { scale: 1.1, x: '-2%' }, to: { scale: 1.1, x: '2%' } },
} as const

export default function HeroMedia({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0)
  const { tier, reduced } = useDeviceTier()

  useEffect(() => {
    if (slides.length < 2 || reduced) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), HOLD)
    return () => clearInterval(id)
  }, [slides.length, reduced])

  if (!slides?.length) {
    return <div className="absolute inset-0 bg-charcoal" />
  }

  const slide = slides[index]
  const kb = KEN_BURNS[slide.focal ?? 'in']
  const useVideo = Boolean(slide.videoUrl) && tier === 'high' && !reduced

  return (
    <div className="absolute inset-0 overflow-hidden bg-charcoal">
      <AnimatePresence mode="sync">
        <motion.div
          key={slide._id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduced ? false : kb.from}
            animate={reduced ? undefined : kb.to}
            transition={{ duration: HOLD / 1000 + 2.2, ease: 'linear' }}
          >
            {useVideo ? (
              <video
                src={slide.videoUrl}
                poster={urlFor(slide.image).width(1600).quality(70).url()}
                autoPlay muted loop playsInline preload="none"
                className="size-full object-cover"
              />
            ) : (
              <Image
                src={urlFor(slide.image).width(2400).quality(82).url()}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(10,8,6,0.72)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-charcoal/75 to-transparent" />
    </div>
  )
}

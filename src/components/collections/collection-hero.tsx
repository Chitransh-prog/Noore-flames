'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import LocalCanvas from '@/components/three/local-canvas'
import CollectionScene from '@/components/three/collection-scene'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'
import type { ProductKind } from '@/lib/commerce/types'

export default function CollectionHero({
  kind,
  title,
  intro,
  eyebrow = 'Collection',
  dark = false,
}: {
  kind?: ProductKind
  title: string
  intro?: string
  eyebrow?: string
  dark?: boolean
}) {
  const section = useRef<HTMLElement>(null)
  const { tier, reduced } = useDeviceTier()

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={section}
      className={`relative flex h-[78vh] min-h-[520px] items-center justify-center overflow-hidden
                  ${dark ? 'bg-charcoal text-ivory' : 'bg-gradient-to-b from-parchment to-ivory'}`}
    >
      <LocalCanvas
        className="pointer-events-none absolute inset-0 z-[2]"
        cameraZ={5.6}
        preset={kind === 'candle' ? 'apartment' : 'studio'}
        shadows={false}
      >
        <CollectionScene kind={kind} tier={tier} reduced={reduced} />
      </LocalCanvas>

      <div
        className={`pointer-events-none absolute inset-0 z-[4] ${
          dark
            ? 'bg-[radial-gradient(ellipse_55%_45%_at_center,rgba(10,8,6,0.6)_0%,transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_55%_45%_at_center,rgba(247,244,239,0.72)_0%,transparent_78%)]'
        }`}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 px-6 pt-20 text-center">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-fluid-3xl">{title}</h1>
        {intro && (
          <p className={`mx-auto mt-5 max-w-xl text-fluid-base ${dark ? 'text-ivory/70' : 'text-smoke'}`}>
            {intro}
          </p>
        )}
        <div className="rule-gold mx-auto mt-8 w-40" />
      </motion.div>
    </section>
  )
}

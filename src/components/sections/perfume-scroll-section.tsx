'use client'

import { useRef } from 'react'
import { useScroll, useTransform, motion, type MotionValue } from 'framer-motion'
import LocalCanvas from '@/components/three/local-canvas'
import PerfumeScrollScene from '@/components/three/perfume-scroll-scene'
import { useDeviceTier } from '@/lib/hooks/use-device-tier'

const BEATS = [
  { k: 'Top', v: 'Bergamot, Pink Pepper, Saffron' },
  { k: 'Heart', v: 'Damask Rose, Oud, Jasmine' },
  { k: 'Base', v: 'Amber, Sandalwood, Vanilla' },
]

export default function PerfumeScrollSection({ accent = '#C9A227' }: { accent?: string }) {
  const section = useRef<HTMLElement>(null)
  const { tier, reduced } = useDeviceTier()

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start end', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  return (
    <section ref={section} className="relative min-h-[220vh] md:min-h-[260vh]">
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-6 md:grid-cols-2">
          <motion.div style={{ y: textY }} className="order-2 md:order-1">
            <p className="eyebrow">The Perfumes</p>
            <h2 className="mt-3 text-fluid-3xl leading-[1.05]">
              Opened once,
              <br />
              remembered always
            </h2>
            <div className="rule-gold my-8 w-32" />
            <ul className="space-y-6">
              {BEATS.map((b, i) => (
                <Beat
                  key={b.k}
                  label={b.k}
                  value={b.v}
                  progress={scrollYProgress}
                  start={0.2 + i * 0.2}
                />
              ))}
            </ul>
          </motion.div>

          <LocalCanvas
            className="order-1 aspect-square w-full md:order-2 md:aspect-auto md:h-[70vh]"
            cameraZ={4.4}
            preset="studio"
          >
            <PerfumeScrollScene
              progress={scrollYProgress}
              accent={accent}
              tier={tier}
              reduced={reduced}
            />
          </LocalCanvas>
        </div>
      </div>
    </section>
  )
}

function Beat({
  label,
  value,
  progress,
  start,
}: {
  label: string
  value: string
  progress: MotionValue<number>
  start: number
}) {
  const opacity = useTransform(progress, [start - 0.08, start + 0.06], [0.18, 1])
  const x = useTransform(progress, [start - 0.08, start + 0.06], [18, 0])

  return (
    <motion.li style={{ opacity, x }} className="border-l border-gold/40 pl-5">
      <p className="eyebrow text-gold">{label} Notes</p>
      <p className="mt-1 text-fluid-base text-smoke">{value}</p>
    </motion.li>
  )
}

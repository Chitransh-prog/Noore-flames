'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { OrbitControls } from '@react-three/drei'
import LocalCanvas from '../three/local-canvas'
import ProductModel from '../three/models/product-model'
import BotanicalElements from '../three/BotanicalElements'
import Reveal from '@/components/reveal'
import Link from 'next/link'
import { Sparkles, Move3d } from 'lucide-react'

const MOMENTS = [
  {
    id: 'perfume',
    label: 'EAU DE PARFUM',
    title: 'Oud Noir',
    notes: 'Kashmiri Saffron · Damask Rose · Smoked Oud',
    desc: 'Crafted with heavy glass and aged botanical oils. A signature fragrance designed for long evening hours and intimate gatherings.',
    price: '₹3,499',
    href: '/product/oud-noir',
  },
  {
    id: 'attar',
    label: 'TRADITIONAL ATTAR',
    title: 'Mukhallat-e-Noor',
    notes: 'Zafran · Mysore Sandalwood · Royal Musk',
    desc: 'Distilled using time-honored Indian traditions. Non-alcoholic, deeply moisturizing oil that settles close to your skin.',
    price: '₹1,899',
    href: '/product/mukhallat-e-noor',
  },
  {
    id: 'candle',
    label: 'HANDPOURED CANDLE',
    title: 'Cutting Chai',
    notes: 'Cardamom · CTC Black Tea · Cinnamon Bark',
    desc: 'Hand-poured with natural soy wax and lead-free cotton wicks. Brings the nostalgic aroma of morning tea rituals into your living space.',
    price: '₹1,299',
    href: '/product/cutting-chai-candle',
  },
]

export default function ProductMoment3D() {
  const [activeTab, setActiveTab] = useState<'perfume' | 'attar' | 'candle'>('perfume')
  const currentMoment = MOMENTS.find((m) => m.id === activeTab)!

  return (
    <section className="relative overflow-hidden bg-[#12100E] py-16 sm:py-28 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#C8AE7A]">INTERACTIVE SHOWROOM</p>
          <h2 className="display mt-3 text-[clamp(1.8rem,4.5vw,4.5rem)] leading-tight text-[#F7F4EE]">
            SCENT, <span className="italic text-[#D4AA50]">MADE VISIBLE</span>
          </h2>
          <p className="mt-3 sm:mt-4 max-w-xl mx-auto text-xs sm:text-sm font-light text-[#F7F4EE]/70 px-2">
            Rotate and inspect our signature artisanal creations in three-dimensional space.
          </p>
        </Reveal>

        {/* Category Switcher Tabs - Responsive Wrap for Mobile */}
        <div className="mt-6 sm:mt-10 flex flex-wrap justify-center gap-1.5 sm:gap-3 px-1">
          {MOMENTS.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(m.id as any)}
              className={`rounded-full px-3.5 py-2 sm:px-6 sm:py-2.5 text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.2em] uppercase transition-all ${
                activeTab === m.id
                  ? 'bg-[#C8AE7A] text-[#181716] shadow-lg scale-[1.02]'
                  : 'bg-[#181716] text-[#F7F4EE]/70 hover:bg-[#24211F] hover:text-[#F7F4EE]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* 3D Canvas + Editorial Detail Grid */}
        <div className="mt-10 sm:mt-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* 3D Model Canvas Viewport */}
          <div className="relative aspect-[4/3.8] sm:aspect-square w-full rounded-[var(--radius-lg)] bg-gradient-to-b from-[#1C1A17] to-[#12100E] border border-[#C8AE7A]/30 overflow-hidden shadow-2xl">
            <LocalCanvas className="h-full w-full" cameraZ={4.6} preset="studio">
              <ambientLight intensity={0.9} />
              <directionalLight position={[4, 6, 4]} intensity={2.2} color="#FFF4DF" />
              <directionalLight position={[-4, 3, -3]} intensity={1.2} color="#D4AA50" />
              <spotLight position={[0, 5, 2]} intensity={1.5} angle={0.5} penumbra={1} color="#FFFFFF" />

              <BotanicalElements count={24} />

              {activeTab === 'perfume' && (
                <ProductModel kind="perfume" accent="#C8AE7A" tier="high" autoRotate={false} />
              )}

              {activeTab === 'attar' && (
                <ProductModel kind="attar" accent="#A86A2A" tier="high" autoRotate={false} />
              )}

              {activeTab === 'candle' && (
                <ProductModel kind="candle" quote="Inspired by morning tea rituals in Old Delhi." tier="high" autoRotate={false} />
              )}

              <OrbitControls
                makeDefault
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={1.2}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 1.8}
              />
            </LocalCanvas>

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-1.5">
              <span className="hidden xs:inline-block text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-[#D4AA50] uppercase font-medium">
                3D REAL-TIME SHOWROOM
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#181716]/85 backdrop-blur-md px-2.5 py-1 text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.15em] text-[#F7F4EE] uppercase">
                <Move3d className="size-3 text-[#D4AA50]" />
                <span>DRAG TO ROTATE</span>
              </span>
            </div>
          </div>

          {/* Editorial Content Column */}
          <div className="flex flex-col justify-center px-1 sm:px-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMoment.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <span className="eyebrow !text-[#C8AE7A]">{currentMoment.label}</span>
                <h3 className="display mt-2 sm:mt-3 text-3xl sm:text-4xl text-[#F7F4EE]">{currentMoment.title}</h3>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#D4AA50]">{currentMoment.notes}</p>
                <div className="rule-gold mt-4 sm:mt-6 w-16 sm:w-20" />
                <p className="mt-4 sm:mt-6 text-sm sm:text-base font-light leading-relaxed text-[#F7F4EE]/80">
                  {currentMoment.desc}
                </p>
                <p className="mt-4 sm:mt-6 text-xl sm:text-2xl font-normal text-[#F7F4EE] tnum">{currentMoment.price}</p>

                <div className="mt-6 sm:mt-8">
                  <Link
                    href={currentMoment.href}
                    className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#C8AE7A] px-6 sm:px-8 py-3 sm:py-3.5 text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] text-[#181716] uppercase transition-all hover:bg-[#D4AA50]"
                  >
                    <Sparkles className="size-4" />
                    <span>VIEW PRODUCT DETAILS</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

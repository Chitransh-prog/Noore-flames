'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { OrbitControls } from '@react-three/drei'
import LocalCanvas from '../three/local-canvas'
import PerfumeBottle from '../three/PerfumeBottle'
import AttarBottle from '../three/AttarBottle'
import CandleModel from '../three/CandleModel'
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
    <section className="relative overflow-hidden bg-[#12100E] py-28 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#C8AE7A]">INTERACTIVE SHOWROOM</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,4.5rem)] text-[#F7F4EE]">
            SCENT, <span className="italic text-[#D4AA50]">MADE VISIBLE</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm font-light text-[#F7F4EE]/70">
            Rotate and inspect our signature artisanal creations in three-dimensional space.
          </p>
        </Reveal>

        {/* Category Switcher Tabs */}
        <div className="mt-10 flex justify-center gap-3">
          {MOMENTS.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(m.id as any)}
              className={`rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.2em] uppercase transition-all ${
                activeTab === m.id
                  ? 'bg-[#C8AE7A] text-[#181716] shadow-lg'
                  : 'bg-[#181716] text-[#F7F4EE]/70 hover:bg-[#24211F] hover:text-[#F7F4EE]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* 3D Canvas + Editorial Detail Grid */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* 3D Model Canvas Viewport */}
          <div className="relative aspect-square w-full rounded-[var(--radius-lg)] bg-gradient-to-b from-[#1C1A17] to-[#12100E] border border-[#C8AE7A]/30 overflow-hidden shadow-2xl">
            <LocalCanvas className="h-full w-full" cameraZ={3.6} preset="studio">
              <ambientLight intensity={0.9} />
              <directionalLight position={[4, 6, 4]} intensity={2.2} color="#FFF4DF" />
              <directionalLight position={[-4, 3, -3]} intensity={1.2} color="#D4AA50" />
              <spotLight position={[0, 5, 2]} intensity={1.5} angle={0.5} penumbra={1} color="#FFFFFF" />

              <BotanicalElements count={24} />

              {activeTab === 'perfume' && (
                <group position={[0, -0.1, 0]}>
                  <PerfumeBottle scale={1.35} tier="high" accentColor="#C8AE7A" />
                </group>
              )}

              {activeTab === 'attar' && (
                <group position={[0, -0.1, 0]}>
                  <AttarBottle scale={1.35} accentColor="#A86A2A" />
                </group>
              )}

              {activeTab === 'candle' && (
                <group position={[0, -0.2, 0]}>
                  <CandleModel scale={1.35} />
                </group>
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

            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-[10px] tracking-[0.25em] text-[#D4AA50] uppercase font-medium">
                3D REAL-TIME SHOWROOM
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#181716]/80 backdrop-blur-md px-3 py-1 text-[10px] tracking-[0.15em] text-[#F7F4EE] uppercase">
                <Move3d className="size-3 text-[#D4AA50]" />
                <span>DRAG TO ROTATE</span>
              </span>
            </div>
          </div>

          {/* Editorial Content Column */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMoment.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <span className="eyebrow !text-[#C8AE7A]">{currentMoment.label}</span>
                <h3 className="display mt-3 text-4xl text-[#F7F4EE]">{currentMoment.title}</h3>
                <p className="mt-2 text-sm font-medium text-[#D4AA50]">{currentMoment.notes}</p>
                <div className="rule-gold mt-6 w-20" />
                <p className="mt-6 text-base font-light leading-relaxed text-[#F7F4EE]/80">
                  {currentMoment.desc}
                </p>
                <p className="mt-6 text-2xl font-normal text-[#F7F4EE] tnum">{currentMoment.price}</p>

                <div className="mt-8">
                  <Link
                    href={currentMoment.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8AE7A] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase transition-all hover:bg-[#D4AA50]"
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

import Image from 'next/image'
import Reveal from '@/components/reveal'
import CraftsmanshipSection from '@/components/sections/craftsmanship'
import MissionVision from '@/components/sections/mission-vision'
import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Our Story & Philosophy — NOOR-E-FLAMES',
  description: 'Learn about the craftsmanship, raw materials, and heritage behind NOOR-E-FLAMES luxury fragrance house.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] pt-32 text-[#181716]">
      {/* Hero Banner */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20 text-center">
        <Reveal>
          <p className="eyebrow !text-[#7D5C1A]">THE NOOR-E-FLAMES ATELIER</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5.5vw,5.2rem)] text-[#181716]">
            Where Fragrance <br />
            <span className="italic text-[#A98950]">Meets Flames</span>
          </h1>
          <div className="rule-gold mx-auto mt-6 w-36" />
          <p className="mt-8 max-w-2xl mx-auto text-lg font-light leading-relaxed text-[#7A6F5E]">
            Founded with a vision to revive the slow art of Indian fragrance, NOOR-E-FLAMES creates artisanal perfumes, non-alcoholic traditional attars, and hand-poured candles that turn everyday moments into cherished memories.
          </p>
        </Reveal>
      </section>

      {/* Narrative Section 1 */}
      <section className="bg-[#181716] py-28 text-[#F7F4EE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] shadow-2xl">
                <Image
                  src="/IMG_1273.jpg"
                  alt="NOOR-E-FLAMES Handcrafted Candle Scene"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <Reveal>
                <p className="eyebrow !text-[#C8AE7A]">OUR ORIGINS</p>
                <h2 className="display mt-3 text-[clamp(2rem,4vw,3.6rem)] leading-tight text-[#F7F4EE]">
                  Born from a reverence <br />
                  <span className="italic text-[#D4AA50]">for quiet luxury.</span>
                </h2>
                <div className="rule-gold mt-6 w-24" />
                <p className="mt-6 text-base font-light leading-relaxed text-[#F7F4EE]/75">
                  In a fast-paced digital world dominated by synthetic, mass-produced perfumes, we sought to build a sanctuary of quiet luxury. A place where scent is treated as fine art, distilled slowly from wild botanicals, pure Mysore sandalwood, and Kashmiri saffron.
                </p>
                <p className="mt-4 text-base font-light leading-relaxed text-[#F7F4EE]/75">
                  Every flame lit and every spray applied is an invitation to slow down, breathe deeply, and reconnect with your personal space.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <CraftsmanshipSection />

      {/* Mission & Vision Section */}
      <MissionVision />

      {/* Call to Explore Collection */}
      <section className="bg-[#F7F4EE] py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="eyebrow !text-[#7D5C1A]">THE DIGITAL SHOWROOM</p>
            <h2 className="display mt-3 text-4xl text-[#181716]">
              Experience Scent, <span className="italic text-[#A98950]">Made Visible</span>
            </h2>
            <p className="mt-4 text-sm font-light text-[#7A6F5E]">
              Discover our complete collection of perfumes, attars, and candles.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 rounded-full bg-[#181716] px-8 py-4 text-xs font-semibold tracking-[0.24em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#A98950]"
              >
                <Sparkles className="size-4 text-[#D4AA50]" />
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

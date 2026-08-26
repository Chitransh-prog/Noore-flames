import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { ArrowRight } from 'lucide-react'

export default function BrandIntro() {
  return (
    <section className="relative overflow-hidden bg-[#F7F4EE] py-28 text-[#181716]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Editorial Product Photography */}
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] shadow-2xl">
              <Image
                src="/IMG_1278.jpg"
                alt="NOOR-E-FLAMES Luxury Fragrance Bottle"
                fill
                priority
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181716]/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#F7F4EE]">
                <p className="eyebrow !text-[#D4AA50]">Signature Collection</p>
                <p className="display mt-1 text-2xl">Oud Noir Eau de Parfum</p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Content */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="eyebrow !text-[#7D5C1A]">THE ART OF ATMOSPHERE</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.05] text-[#181716]">
                Luxury should feel <br />
                <span className="italic text-[#A98950]">natural & meaningful.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rule-gold mt-6 w-24" />
              <p className="mt-6 text-[clamp(1rem,1.2vw,1.15rem)] font-light leading-relaxed text-[#7A6F5E]">
                NOOR-E-FLAMES is an artisanal fragrance house founded on a simple philosophy:
                fragrance should not merely be worn, it should create an atmosphere and evoke cherished memories.
              </p>
              <p className="mt-4 text-[clamp(0.95rem,1.1vw,1.05rem)] font-light leading-relaxed text-[#7A6F5E]">
                From hand-poured soy wax candles that flicker with warm light, to pure non-alcoholic traditional attars
                and fine eau de parfums, every creation is blended in small batches using natural botanicals and premium essential oils.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-10 flex items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 rounded-full bg-[#181716] px-8 py-3.5 text-xs font-semibold tracking-[0.24em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#A98950]"
                >
                  <span>OUR STORY</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

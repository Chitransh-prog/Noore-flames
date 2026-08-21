import { PortableText } from 'next-sanity'
import GateIntro from '@/components/gate-intro'
import BestCollection from '@/components/sections/best-collection'
import AudienceDuo from '@/components/sections/audience-duo'
import WarmAssurances from '@/components/sections/warm-assurances'
import BrandPillars from '@/components/sections/brand-pillars'
import Gifting from '@/components/sections/gifting'
import MarkFlourish from '@/components/sections/mark-flourish'
import PerfumeScrollSection from '@/components/sections/perfume-scroll-section'
import CandleScrollSection from '@/components/sections/candle-scroll-section'
import Reveal from '@/components/reveal'
import { getAllProducts, getHomePage } from '@/lib/commerce'
import type { Product } from '@/lib/commerce/types'

export const revalidate = 60

export default async function HomePage() {
  const [all, page] = await Promise.all([
    getAllProducts().catch(() => [] as Product[]),
    getHomePage().catch(() => null),
  ])

  return (
    <>
      <GateIntro
        videoUrl={page?.gateVideoUrl ?? '/gate.mp4'}
        wordmark={page?.gateWordmark}
        tagline={page?.gateTagline}
        midText={page?.gateMidText}
        endText={page?.gateEndText}
      />

      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <Reveal>
          <p className="eyebrow">{page?.introEyebrow ?? 'The Signature Eight'}</p>
          <h2 className="mt-3 display text-fluid-2xl">
            {page?.introHeadline ?? 'Crafted, not manufactured'}
          </h2>
          <div className="rule-gold mx-auto mt-6 w-40" />
          <p className="mt-7 leading-relaxed text-smoke">
            {page?.introBody ??
              'A carefully curated collection of luxury perfumes, traditional attars and handcrafted candles — made with natural ingredients and premium essential oils.'}
          </p>
        </Reveal>
        {all.length === 0 && (
          <p className="mt-10 text-sm text-smoke/70">
            Catalogue is empty — add products in /studio.
          </p>
        )}
      </section>

      <AudienceDuo products={all} />

      <BestCollection products={all} />

      <PerfumeScrollSection />

      <Gifting products={all} />

      <CandleScrollSection />

      <WarmAssurances />

      {page?.storyBody && (
        <section className="relative overflow-hidden bg-parchment py-28">
          <div className="pointer-events-none absolute inset-0 opacity-[0.03] [background:repeating-conic-gradient(rgba(196,168,130,0.3)_0%_25%,transparent_0%_50%)_0_0/60px_60px]" />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <Reveal>
              <p className="eyebrow">Our Story</p>
              <h2 className="display mt-4 text-fluid-2xl leading-tight">
                {page.storyHeadline ?? 'We began with a simple frustration'}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 leading-relaxed text-smoke">
                <PortableText value={page.storyBody} />
              </div>
              {page.storyClosingLine && (
                <p className="display mt-8 text-fluid-lg italic text-charcoal">
                  {page.storyClosingLine}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      )}

      <BrandPillars />

      {page?.ctaHeadline && (
        <section className="relative bg-charcoal px-6 py-32 text-ivory">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow !text-gold-light">Our Philosophy</p>
            <h2 className="display mt-4 text-fluid-2xl leading-tight">{page.ctaHeadline}</h2>
            {page.ctaBody && (
              <p className="mt-6 leading-relaxed text-ivory/70">{page.ctaBody}</p>
            )}
          </Reveal>
        </section>
      )}

      <MarkFlourish />
    </>
  )
}

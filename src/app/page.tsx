import SimpleHero from '@/components/hero/simple-hero'
import BestCollection from '@/components/sections/best-collection'
import AudienceDuo from '@/components/sections/audience-duo'
import WarmAssurances from '@/components/sections/warm-assurances'
import BrandPillars from '@/components/sections/brand-pillars'
import BrandStory from '@/components/sections/brand-story'
import Gifting from '@/components/sections/gifting'
import MarkFlourish from '@/components/sections/mark-flourish'
import PerfumeScrollSection from '@/components/sections/perfume-scroll-section'
import CandleScrollSection from '@/components/sections/candle-scroll-section'
import Reveal from '@/components/reveal'
import { getAllProducts, getSiteSettings, getHeroSlides } from '@/lib/commerce'
import type { Product } from '@/lib/commerce/types'

export const revalidate = 60

export default async function HomePage() {
  const [all, settings, slides] = await Promise.all([
    getAllProducts().catch(() => [] as Product[]),
    getSiteSettings().catch(() => null),
    getHeroSlides().catch(() => []),
  ])

  return (
    <>
      <SimpleHero slides={slides} />

      <section className="mx-auto max-w-3xl px-6 pt-20 text-center">
        <Reveal>
          <p className="eyebrow">The Signature Eight</p>
          <h2 className="mt-3 text-fluid-2xl">
            Crafted, <em className="script text-fluid-2xl">not manufactured</em>
          </h2>
          <div className="rule-gold mx-auto mt-6 w-40" />
          <p className="mt-7 leading-relaxed text-smoke">
            A carefully curated collection of luxury perfumes, traditional attars and handcrafted
            candles — made with natural ingredients and premium essential oils.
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

      <BrandStory />

      <BrandPillars />

      <MarkFlourish />
    </>
  )
}

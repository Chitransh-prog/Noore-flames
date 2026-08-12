import CinematicHero from '@/components/hero/cinematic-hero'
import CategoryRow from '@/components/sections/category-row'
import BrandPillars from '@/components/sections/brand-pillars'
import BrandStory from '@/components/sections/brand-story'
import Assurances from '@/components/sections/assurances'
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

  const perfumes = all.filter((p) => p.kind === 'perfume')
  const attars = all.filter((p) => p.kind === 'attar')
  const candles = all.filter((p) => p.kind === 'candle')
  const forHer = all.filter((p) => p.forWomen)

  return (
    <>
      <CinematicHero slides={slides} />

      <Assurances />

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal>
          <p className="eyebrow">The Signature Eight</p>
          <h2 className="mt-3 text-fluid-2xl">Crafted, not manufactured</h2>
          <div className="rule-gold mx-auto mt-6 w-40" />
          <p className="mt-7 leading-relaxed text-smoke">
            A carefully curated collection of eight products — luxury perfumes, traditional attars
            and handcrafted scented candles. Every one made with high-quality natural ingredients,
            premium essential oils and clean-burning natural wax.
          </p>
        </Reveal>
        {all.length === 0 && (
          <p className="mt-10 text-sm text-smoke/70">
            Catalogue is empty — add products in /studio.
          </p>
        )}
      </section>

      <CategoryRow
        eyebrow="Eau de Parfum"
        title="The Perfumes"
        blurb="Built on natural oils and given the time to settle properly. Designed to evoke emotion, confidence and elegance — and to still be there at the end of the evening."
        href="/collections/perfumes"
        products={perfumes}
      />

      <PerfumeScrollSection />

      <CategoryRow
        eyebrow="Alcohol-free · Oil-based"
        title="The Attars"
        blurb="Traditional oil perfumes, blended and aged before bottling. Concentrated enough that two drops carry the whole day, and close enough to the skin to stay yours."
        href="/collections/attars"
        products={attars}
      />

      <CategoryRow
        eyebrow="Hand-poured"
        title="The Candles"
        blurb="Natural wax, cotton wicks and a line worth keeping printed on every jar. More than candles — they become memories, gifts, and moments of comfort."
        href="/collections/candles"
        products={candles}
        dark
      />

      <CandleScrollSection />

      <BrandStory />

      {forHer.length > 0 && (
        <CategoryRow
          eyebrow="For Her"
          title="For Her"
          blurb="A collection that celebrates confidence, grace and individuality — designed to complement her presence and become a signature part of her aura."
          href="/collections/for-her"
          products={forHer}
        />
      )}

      <BrandPillars />

      <section className="relative grain bg-charcoal px-6 py-32 text-ivory">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">Our Philosophy</p>
          <h2 className="mt-4 text-fluid-2xl leading-tight">True luxury isn&rsquo;t loud.</h2>
          <p className="mt-6 leading-relaxed text-ivory/70">
            It&rsquo;s pure. It&rsquo;s intentional. It&rsquo;s timeless. We are here for those who
            choose quality over quantity, authenticity over trends, and meaningful experiences over
            ordinary products.
          </p>
        </Reveal>
      </section>
    </>
  )
}

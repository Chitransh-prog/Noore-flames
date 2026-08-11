import CinematicHero from '@/components/hero/cinematic-hero'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import PerfumeScrollSection from '@/components/sections/perfume-scroll-section'
import CandleScrollSection from '@/components/sections/candle-scroll-section'
import { getFeaturedProducts, getSiteSettings, getHeroSlides } from '@/lib/commerce'

export const revalidate = 60

export default async function HomePage() {
  const [products, settings, slides] = await Promise.all([
    getFeaturedProducts(),
    getSiteSettings(),
    getHeroSlides(),
  ])

  return (
    <>
      <CinematicHero
        slides={slides}
        tagline={settings?.heroHeadline ? 'Where Fragrance Meets' : 'Where Fragrance Meets'}
        accent="Flames"
      />

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="text-center">
          <p className="eyebrow">The Signature Eight</p>
          <h2 className="mt-3 text-fluid-2xl">Crafted, not manufactured</h2>
          <div className="rule-gold mx-auto mt-6 w-40" />
        </Reveal>

        {products.length === 0 ? (
          <p className="mt-16 text-center text-sm text-smoke">
            No products published yet — add them in the Studio.
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
            {products.map((p, i) => (
              <Reveal key={p._id} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <PerfumeScrollSection />
      <CandleScrollSection />

      <section className="relative grain bg-charcoal px-6 py-32 text-ivory">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">Our Philosophy</p>
          <h2 className="mt-4 text-fluid-2xl leading-tight">True luxury isn&rsquo;t loud.</h2>
          <p className="mt-6 leading-relaxed text-ivory/70">
            It&rsquo;s pure. It&rsquo;s intentional. It&rsquo;s timeless. We are here for those who choose
            quality over quantity, authenticity over trends, and meaningful experiences over ordinary products.
          </p>
        </Reveal>
      </section>
    </>
  )
}

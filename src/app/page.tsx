import Link from 'next/link'
import Hero3D from '@/components/hero-3d'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import { getFeaturedProducts, getSiteSettings } from '@/lib/commerce'

export const revalidate = 60

export default async function HomePage() {
  const [products, settings] = await Promise.all([getFeaturedProducts(), getSiteSettings()])

  return (
    <>
      <section className="relative grain flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-parchment to-ivory">
        <Hero3D />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24">
          <Reveal>
            <p className="eyebrow">Est. New Delhi</p>
            <h1 className="mt-4 max-w-xl text-5xl leading-[1.05] md:text-7xl">
              {settings?.heroHeadline ?? 'Where Fragrance Meets Flames'}
            </h1>
            <p className="mt-6 max-w-md text-smoke">
              {settings?.heroSub ??
                'Luxury perfumes, traditional attars and handcrafted candles — made with natural ingredients and premium essential oils.'}
            </p>
            <Link href="/collections/perfumes" className="mt-10 inline-block border-b border-gold pb-1">
              <span className="eyebrow !text-charcoal">Discover the Collection</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="text-center">
          <p className="eyebrow">The Signature Eight</p>
          <h2 className="mt-3 text-4xl">Crafted, not manufactured</h2>
          <div className="rule-gold mx-auto mt-6 w-40" />
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p._id} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative grain bg-charcoal px-6 py-32 text-ivory">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">Our Philosophy</p>
          <h2 className="mt-4 text-4xl leading-tight">True luxury isn&rsquo;t loud.</h2>
          <p className="mt-6 leading-relaxed text-ivory/70">
            It&rsquo;s pure. It&rsquo;s intentional. It&rsquo;s timeless. We are here for those who choose
            quality over quantity, authenticity over trends, and meaningful experiences over ordinary products.
          </p>
        </Reveal>
      </section>
    </>
  )
}

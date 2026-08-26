'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import { MOCK_PRODUCTS } from '@/lib/commerce/mock-products'
import type { ProductKind } from '@/lib/commerce/types'
import { Search, SlidersHorizontal } from 'lucide-react'

function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') as ProductKind | 'all' | null

  const [activeCategory, setActiveCategory] = useState<ProductKind | 'all'>(
    initialCategory || 'all'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured')

  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS]

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.kind === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tagline?.toLowerCase().includes(q) ||
          p.notes?.top?.some((n) => n.toLowerCase().includes(q)) ||
          p.notes?.heart?.some((n) => n.toLowerCase().includes(q))
      )
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.variants?.[0]?.price || 0) - (b.variants?.[0]?.price || 0))
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.variants?.[0]?.price || 0) - (a.variants?.[0]?.price || 0))
    }

    return result
  }, [activeCategory, searchQuery, sortBy])

  return (
    <main className="min-h-screen bg-[#F7F4EE] pt-32 pb-24 text-[#181716]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#7D5C1A]">THE DIGITAL SHOWROOM</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4.8rem)] text-[#181716]">
            All <span className="italic text-[#A98950]">Creations</span>
          </h1>
          <div className="rule-gold mx-auto mt-6 w-32" />
          <p className="mt-6 max-w-xl mx-auto text-sm font-light leading-relaxed text-[#7A6F5E]">
            Explore our complete portfolio of artisanal eau de parfums, traditional non-alcoholic attars, and hand-poured candles.
          </p>
        </Reveal>

        {/* Filter and Control Bar */}
        <div className="mt-14 flex flex-col gap-6 border-b border-[#C8AE7A]/30 pb-6 md:flex-row md:items-center md:justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Everything' },
              { id: 'perfume', label: 'Perfumes' },
              { id: 'attar', label: 'Attars' },
              { id: 'candle', label: 'Candles' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-all ${
                  activeCategory === tab.id
                    ? 'bg-[#181716] text-[#F7F4EE] shadow'
                    : 'bg-white text-[#7A6F5E] hover:bg-[#E8DFCF] hover:text-[#181716]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative min-w-[200px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#7A6F5E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes or names..."
                className="w-full rounded-full border border-[#C8AE7A]/30 bg-white py-2 pl-10 pr-4 text-xs text-[#181716] placeholder-[#7A6F5E]/60 focus:border-[#A98950] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-[#7A6F5E]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="rounded-full border border-[#C8AE7A]/30 bg-white py-2 px-4 text-xs font-medium text-[#181716] focus:border-[#A98950] focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="display text-2xl text-[#181716]">No fragrance creations found matching your search.</p>
              <button
                onClick={() => {
                  setActiveCategory('all')
                  setSearchQuery('')
                }}
                className="mt-6 rounded-full bg-[#181716] px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase"
              >
                RESET FILTERS
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE] pt-32 text-center">Loading showroom...</div>}>
      <ShopContent />
    </Suspense>
  )
}

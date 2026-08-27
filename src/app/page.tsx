import { SylvaHero } from '@/shaders/landing-pages/LandingPages'
import BrandIntro from '@/components/sections/brand-intro'
import CategoryPanels from '@/components/sections/category-panels'
import BestCollection from '@/components/sections/best-collection'
import ProductMoment3D from '@/components/sections/product-moment-3d'
import CraftsmanshipSection from '@/components/sections/craftsmanship'
import MissionVision from '@/components/sections/mission-vision'
import JournalSection from '@/components/sections/journal-section'
import InstagramGrid from '@/components/sections/instagram-grid'
import NewsletterSection from '@/components/sections/newsletter'
import { getAllProducts } from '@/lib/commerce'
import type { Product } from '@/lib/commerce/types'

import { client } from '@/sanity/lib/client'
import { HOME_PAGE_QUERY } from '@/lib/sanity/queries'

export const revalidate = 60

export default async function HomePage() {
  const [allProducts, homePageData] = await Promise.all([
    getAllProducts().catch(() => [] as Product[]),
    client.fetch(HOME_PAGE_QUERY).catch(() => null),
  ])

  return (
    <main className="w-full bg-[#181716]">
      {/* 1. Immersive 3D Sylva Hero */}
      <section className="min-h-screen lg:h-screen w-full relative overflow-hidden">
        <SylvaHero variant="living-green" cmsData={homePageData} />
      </section>

      {/* 2. Brand Introduction ("THE ART OF ATMOSPHERE") */}
      <BrandIntro />

      {/* 3. Collections Editorial Showcase (Perfumes, Attars, Candles) */}
      <CategoryPanels />

      {/* 4. Featured Products Grid */}
      <div className="bg-[#F7F4EE]">
        <BestCollection products={allProducts} />
      </div>

      {/* 5. Real-Time 3D Product Moment ("SCENT, MADE VISIBLE.") */}
      <ProductMoment3D />

      {/* 6. The Pillars of Craftsmanship */}
      <CraftsmanshipSection />

      {/* 7. Mission & Vision Editorial Slabs */}
      <MissionVision />

      {/* 8. The Atelier Journal Stories */}
      <JournalSection />

      {/* 9. Instagram / Social Proof Grid */}
      <InstagramGrid />

      {/* 10. Newsletter Atelier Circle */}
      <NewsletterSection />
    </main>
  )
}

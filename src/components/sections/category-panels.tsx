import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { ArrowUpRight } from 'lucide-react'

const CATEGORIES = [
  {
    title: 'PERFUMES',
    subtitle: 'Elegant signature fragrances crafted with rare botanicals and aged oils.',
    image: '/IMG_1278.jpg',
    href: '/shop?category=perfumes',
    count: '04 Expressions',
  },
  {
    title: 'ATTARS',
    subtitle: 'Traditional non-alcoholic fragrance oils, reimagined with modern refinement.',
    image: '/IMG_1283.jpg',
    href: '/shop?category=attars',
    count: '03 Concentrates',
  },
  {
    title: 'CANDLES',
    subtitle: 'Handcrafted scented candles designed for atmosphere, warmth and memory.',
    image: '/IMG_1274.jpg',
    href: '/shop?category=candles',
    count: '05 Creations',
  },
]

export default function CategoryPanels() {
  return (
    <section className="bg-[#181716] py-28 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#C8AE7A]">DISCOVER THE WORLD</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.8rem)] text-[#F7F4EE]">
            Explore Our <span className="italic text-[#D4AA50]">Collections</span>
          </h2>
          <div className="rule-gold mx-auto mt-6 w-32" />
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.15}>
              <Link href={cat.href} className="group relative block overflow-hidden rounded-[var(--radius-lg)] bg-[#24211F]">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181716] via-[#181716]/40 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="eyebrow !text-[#C8AE7A]">{cat.count}</span>
                  <h3 className="display mt-2 text-3xl font-light text-[#F7F4EE] group-hover:text-[#D4AA50] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-[#F7F4EE]/75 line-clamp-2">
                    {cat.subtitle}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#C8AE7A] uppercase group-hover:translate-x-1 transition-transform">
                    <span>EXPLORE COLLECTION</span>
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

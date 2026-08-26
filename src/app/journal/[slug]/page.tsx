import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { ArrowLeft } from 'lucide-react'

const ARTICLES_DATA: Record<string, any> = {
  'art-of-attar-making': {
    title: 'The Ancient Art of Indian Attar Making',
    category: 'HERITAGE',
    date: 'OCTOBER 24, 2024',
    readTime: '5 MIN READ',
    image: '/IMG_1283.jpg',
    content: [
      'For over four centuries, the historic perfume capital of Kannauj in Uttar Pradesh has practiced the sacred art of hydro-distillation using traditional copper degs and bhabka receivers.',
      'Unlike western alcohol-based eau de parfums, traditional Indian attars are 100% natural, non-alcoholic concentrated oils distilled directly into pure Mysore sandalwood oil base.',
      'The process is astonishingly quiet and natural: flower petals are hand-harvested at dawn, sealed inside copper stills with mud paste, and boiled over gentle wood fires. The fragrant steam travels through bamboo pipes into sandalwood receivers submerged in cool water tanks.',
      'At NOOR-E-FLAMES, our Mukhallat-e-Noor and Sultan’s Amber attars honor this timeless heritage, blending aged sandalwood with Kashmiri saffron and damask rose to create intimate scents that fuse with your skin’s natural heat.',
    ],
  },
  'scent-layering-guide': {
    title: 'Notes on Olfaction: The Science of Scent Layering',
    category: 'CRAFT',
    date: 'NOVEMBER 12, 2024',
    readTime: '4 MIN READ',
    image: '/IMG_1278.jpg',
    content: [
      'Scent layering is an intimate art form that transforms fragrance wearing from a simple routine into a deeply personal signature.',
      'To build a scent signature that endures for over 18 hours, begin with an oil-based foundation: apply a small dab of concentrated attar onto your pulse points—wrists, behind the ears, and base of the throat.',
      'Allow the attar oil to absorb into your warm skin for two minutes. Then, mist a complementary Eau de Parfum (such as Oud Noir or Zafran Bloom) over your collarbones and clothing.',
      'The alcohol in the spray carries top notes into the ambient air, while the attar base oil anchors the heart and base notes to your body, evolving beautifully throughout the day.',
    ],
  },
  'candle-care-ritual': {
    title: 'The Atelier Guide to Candle Rituals & Care',
    category: 'LIVING',
    date: 'DECEMBER 02, 2024',
    readTime: '3 MIN READ',
    image: '/IMG_1274.jpg',
    content: [
      'A fine handcrafted candle is a living object that responds to how you care for it. To ensure clean, soot-free burning and maximum scent throw, follow these essential atelier rituals.',
      'First Burn Memory: Always allow your candle to burn until the melted wax pool reaches the edge of the vessel on its very first lighting (typically 2 to 3 hours). This prevents tunneling.',
      'Wick Maintenance: Before relighting, trim the cotton wick to 1/4 inch. A trimmed wick ensures a steady, flickering flame without carbon buildup.',
      'Safety & Atmosphere: Place your candle away from drafts, and extinguish it using a snuffer rather than blowing it out to preserve the fragrant air in your sanctuary.',
    ],
  },
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = ARTICLES_DATA[slug] || ARTICLES_DATA['art-of-attar-making']

  return (
    <main className="min-h-screen bg-[#F7F4EE] pt-32 pb-24 text-[#181716]">
      <article className="mx-auto max-w-3xl px-6">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#7D5C1A] uppercase hover:text-[#181716] transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>BACK TO JOURNAL</span>
        </Link>

        <header className="mt-8">
          <span className="eyebrow !text-[#7D5C1A]">{article.category}</span>
          <h1 className="display mt-3 text-[clamp(2rem,4vw,3.5rem)] leading-tight text-[#181716]">
            {article.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-xs font-light text-[#7A6F5E]">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)] shadow-lg">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-lg font-light leading-relaxed text-[#181716]/85">
          {article.content.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="rule-gold mt-16" />

        <footer className="mt-10 flex items-center justify-between">
          <p className="display text-xl text-[#181716]">NOOR-E-FLAMES Atelier</p>
          <Link
            href="/shop"
            className="rounded-full bg-[#181716] px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase"
          >
            DISCOVER COLLECTION
          </Link>
        </footer>
      </article>
    </main>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { ArrowUpRight } from 'lucide-react'

export const metadata = {
  title: 'The Journal — NOOR-E-FLAMES',
  description: 'Notes on olfaction, Indian scent traditions, craftsmanship, and the art of atmospheric living.',
}

const ARTICLES = [
  {
    slug: 'art-of-attar-making',
    title: 'The Ancient Art of Indian Attar Making',
    category: 'HERITAGE',
    date: 'OCTOBER 24, 2024',
    readTime: '5 MIN READ',
    image: '/IMG_1283.jpg',
    excerpt: 'Exploring the slow hydro-distillation process in copper degs that has preserved Indian scent traditions for centuries.',
  },
  {
    slug: 'scent-layering-guide',
    title: 'Notes on Olfaction: The Science of Scent Layering',
    category: 'CRAFT',
    date: 'NOVEMBER 12, 2024',
    readTime: '4 MIN READ',
    image: '/IMG_1278.jpg',
    excerpt: 'How pairing fine eau de parfum with concentrated attars creates a unique olfactory signature that evolves throughout the day.',
  },
  {
    slug: 'candle-care-ritual',
    title: 'The Atelier Guide to Candle Rituals & Care',
    category: 'LIVING',
    date: 'DECEMBER 02, 2024',
    readTime: '3 MIN READ',
    image: '/IMG_1274.jpg',
    excerpt: 'Simple steps for wick trimming, wax pool memory, and maximizing the throw of your handcrafted soy wax candles.',
  },
]

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] pt-32 pb-24 text-[#181716]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#7D5C1A]">THE ATELIER JOURNAL</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4.8rem)] text-[#181716]">
            Notes on <span className="italic text-[#A98950]">Olfaction & Craft</span>
          </h1>
          <div className="rule-gold mx-auto mt-6 w-32" />
          <p className="mt-6 max-w-xl mx-auto text-sm font-light leading-relaxed text-[#7A6F5E]">
            A collection of essays and guides on perfume heritage, ingredients, and the art of atmospheric living.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {ARTICLES.map((art, i) => (
            <Reveal key={art.slug} delay={i * 0.15}>
              <Link href={`/journal/${art.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-[#E8DFCF]">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#181716]/80 backdrop-blur-md px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase">
                    {art.category}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-3 text-[11px] font-light text-[#7A6F5E]">
                    <span>{art.date}</span>
                    <span>•</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h2 className="display mt-2 text-2xl font-normal text-[#181716] group-hover:text-[#A98950] transition-colors">
                    {art.title}
                  </h2>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#7A6F5E]">
                    {art.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#7D5C1A] uppercase">
                    <span>READ ESSAY</span>
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  )
}

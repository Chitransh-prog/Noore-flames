import Link from 'next/link'
import Newsletter from '@/components/sections/newsletter'

export default function SiteFooter() {
  return (
    <footer className="relative mt-32 bg-charcoal px-6 py-20 text-ivory grain">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="display text-3xl tracking-[0.18em]">NOOR·E·FLAMES</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">
            Where Fragrance Meets Flames. Luxury inspired by nature, crafted with passion,
            remembered through fragrance.
          </p>
        </div>
        <div>
          <p className="eyebrow text-gold">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/70">
            <li><Link href="/collections/perfumes">Perfumes</Link></li>
            <li><Link href="/collections/attars">Attars</Link></li>
            <li><Link href="/collections/candles">Candles</Link></li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <Newsletter />
        </div>

        <div>
          <p className="eyebrow text-gold">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/70">
            <li>Nooreflames@gmail.com</li>
            <li>Najafgarh, New Delhi 110043</li>
            <li><Link href="/policies/shipping">Shipping &amp; Returns</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-7xl border-t border-ivory/10 pt-6 text-xs text-ivory/40">
        © {new Date().getFullYear()} Noor-e-Flames. All rights reserved.
      </div>
    </footer>
  )
}

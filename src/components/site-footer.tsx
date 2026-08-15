import Link from 'next/link'
import Newsletter from '@/components/sections/newsletter'

export default function SiteFooter() {
  return (
    <div className="px-4 pb-6 sm:px-6">
      <footer className="relative mx-auto max-w-7xl overflow-hidden rounded-[var(--radius-xl)] bg-charcoal px-6 py-16 text-ivory sm:px-12 sm:py-20">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="display text-3xl tracking-[0.16em]">NOOR·E·FLAMES</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/60">
              Where Fragrance Meets Flames. Luxury inspired by nature, crafted with passion,
              remembered through fragrance.
            </p>
          </div>

          <div>
            <p className="eyebrow !text-[color:var(--warm-cream)]">Shop</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              <li><Link href="/collections/perfumes">Perfumes</Link></li>
              <li><Link href="/collections/attars">Attars</Link></li>
              <li><Link href="/collections/candles">Candles</Link></li>
              <li><Link href="/collections/for-her">For Her</Link></li>
            </ul>
          </div>

          <div>
            <Newsletter />
          </div>

          <div>
            <p className="eyebrow !text-[color:var(--warm-cream)]">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              <li>Nooreflames@gmail.com</li>
              <li>Najafgarh, New Delhi 110043</li>
              <li><Link href="/policies/shipping">Shipping &amp; Returns</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-ivory/10 pt-6 text-xs text-ivory/40">
          © {new Date().getFullYear()} Noor-e-Flames. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

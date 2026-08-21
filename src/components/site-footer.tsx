import Link from 'next/link'
import Newsletter from '@/components/sections/newsletter'

export default function SiteFooter() {
  return (
    <div className="px-4 pb-6 sm:px-6">
      <footer className="relative mx-auto max-w-7xl overflow-hidden rounded-[var(--radius-xl)] bg-teak px-6 py-16 text-ivory sm:px-12 sm:py-20">
        {/* subtle sandstone texture overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background:repeating-conic-gradient(rgba(196,168,130,0.3)_0%_25%,transparent_0%_50%)_0_0/60px_60px]" />

        <div className="relative grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="display text-3xl tracking-[0.16em]">
              NOOR<span className="text-gold-light">·</span>E<span className="text-gold-light">·</span>FLAMES
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/55">
              Where Fragrance Meets Flames. Luxury inspired by nature, crafted with passion,
              remembered through fragrance.
            </p>
            <div className="mt-6 h-px w-32 bg-gradient-to-r from-gold-light/50 to-transparent" />
          </div>

          <div>
            <p className="eyebrow !text-gold-light">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/65">
              <li><Link href="/collections/perfumes" className="transition-colors hover:text-gold-light">Perfumes</Link></li>
              <li><Link href="/collections/attars" className="transition-colors hover:text-gold-light">Attars</Link></li>
              <li><Link href="/collections/candles" className="transition-colors hover:text-gold-light">Candles</Link></li>
              <li><Link href="/collections/for-her" className="transition-colors hover:text-gold-light">For Her</Link></li>
            </ul>
          </div>

          <div>
            <Newsletter />
          </div>

          <div>
            <p className="eyebrow !text-gold-light">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/65">
              <li>Nooreflames@gmail.com</li>
              <li>Najafgarh, New Delhi 110043</li>
              <li><Link href="/policies/shipping" className="transition-colors hover:text-gold-light">Shipping &amp; Returns</Link></li>
            </ul>
          </div>
        </div>

        <div className="relative mt-16 border-t border-ivory/10 pt-6 text-xs text-ivory/35">
          © {new Date().getFullYear()} Noor-e-Flames. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

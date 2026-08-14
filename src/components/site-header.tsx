'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ShoppingBag, Heart, ArrowRight } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'
import MobileNav from '@/components/mobile-nav'
import SearchOverlay from '@/components/search-overlay'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/collections/all', label: 'Shop' },
  { href: '/collections/perfumes', label: 'Perfumes' },
  { href: '/collections/candles', label: 'Candles' },
  { href: '/about', label: 'About' },
]

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const count = useCart((s) => s.count())
  const toggle = useCart((s) => s.toggle)
  const wishCount = useWishlist((s) => s.items.length)

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[38px] z-50 px-4 pt-3 sm:px-6 sm:pt-5">
      <div
        className={cn(
          'pointer-events-auto mx-auto flex max-w-6xl items-center rounded-full border transition-all duration-500',
          scrolled
            ? 'border-charcoal/10 bg-ivory/95 shadow-[0_8px_30px_rgba(20,15,10,0.08)] backdrop-blur-md'
            : 'border-white/10 bg-charcoal/85 backdrop-blur-md',
        )}
      >
        {/* ── MOBILE / TABLET (< lg): hamburger · centred logo · actions ── */}
        <div className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-2 py-2 pl-2 pr-2 sm:pl-3 sm:pr-3 lg:hidden">
          <MobileNav />

          <Link
            href="/"
            aria-label="Noor-e-Flames — Home"
            className="flex items-center justify-center gap-2"
          >
            <Image
              src="/Logo.png"
              alt=""
              width={140}
              height={40}
              priority
              className={cn(
                'h-7 w-auto transition-[filter] duration-500 sm:h-8',
                scrolled ? '' : 'brightness-0 invert',
              )}
            />
            <span
              className={cn(
                'display hidden text-[clamp(0.95rem,2.4vw,1.2rem)] font-light tracking-[0.14em] transition-colors sm:inline',
                scrolled ? 'text-charcoal' : 'text-ivory',
              )}
            >
              Noor-e-Flames
            </span>
          </Link>

          <div className="flex items-center gap-0.5">
            <SearchOverlay />
            <button
              onClick={() => toggle(true)}
              aria-label="Open cart"
              className={cn(
                'relative grid size-10 place-items-center transition-colors',
                scrolled ? 'text-charcoal' : 'text-ivory',
              )}
            >
              <ShoppingBag className="size-5" strokeWidth={1.5} />
              {mounted && count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── DESKTOP (lg+): wordmark left · nav centre · CTA right ── */}
        <div className="hidden w-full items-center gap-6 py-2 pl-6 pr-2 lg:flex">
          <Link
            href="/"
            aria-label="Noor-e-Flames — Home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <Image
              src="/Logo.png"
              alt=""
              width={140}
              height={40}
              priority
              className={cn(
                'h-8 w-auto transition-[filter] duration-500',
                scrolled ? '' : 'brightness-0 invert',
              )}
            />
            <span
              className={cn(
                'display text-lg font-light tracking-[0.16em] transition-colors',
                scrolled ? 'text-charcoal' : 'text-ivory',
              )}
            >
              NOOR<span className={scrolled ? 'text-gold-deep' : 'text-[color:var(--warm-cream)]'}>·</span>E<span className={scrolled ? 'text-gold-deep' : 'text-[color:var(--warm-cream)]'}>·</span>FLAMES
            </span>
          </Link>

          <nav className="mx-auto flex items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  scrolled
                    ? 'text-charcoal hover:text-gold-deep'
                    : 'text-ivory/90 hover:text-white',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <SearchOverlay />

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={cn(
                'relative grid size-10 place-items-center transition-colors',
                scrolled ? 'text-charcoal hover:text-gold-deep' : 'text-ivory/90 hover:text-white',
              )}
            >
              <Heart className="size-5" strokeWidth={1.5} />
              {mounted && wishCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                  {wishCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => toggle(true)}
              aria-label="Open cart"
              className={cn(
                'relative grid size-10 place-items-center transition-colors',
                scrolled ? 'text-charcoal hover:text-gold-deep' : 'text-ivory/90 hover:text-white',
              )}
            >
              <ShoppingBag className="size-5" strokeWidth={1.5} />
              {mounted && count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                  {count}
                </span>
              )}
            </button>

            {/* SHOP button — FOR·LIVING's dark CTA */}
            <Link
              href="/collections/all"
              className={cn(
                'ml-3 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors',
                scrolled
                  ? 'bg-charcoal text-ivory hover:bg-gold-deep'
                  : 'bg-ivory text-charcoal hover:bg-[color:var(--warm-cream)]',
              )}
            >
              Shop
              <ArrowRight className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

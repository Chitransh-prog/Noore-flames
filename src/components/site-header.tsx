'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'
import MobileNav from '@/components/mobile-nav'
import SearchOverlay from '@/components/search-overlay'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/about', label: 'About Us' },
  { href: '/collections/all', label: 'Collections' },
  { href: '/collections/perfumes', label: 'Shop' },
  { href: '/wishlist', label: 'Wishlist' },
]

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const count = useCart((s) => s.count())
  const toggle = useCart((s) => s.toggle)
  const wishCount = useWishlist((s) => s.items.length)

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-[38px] z-50 transition-all duration-500',
        scrolled
          ? 'bg-ivory/95 py-2 shadow-[0_1px_0_rgba(182,130,53,0.18)] backdrop-blur-md'
          : 'bg-ivory/85 py-4 backdrop-blur-sm',
      )}
    >
      {/* MOBILE + TABLET (< lg): 3-column, logo centred
          DESKTOP (lg+):         hamburger hidden, nav centre, actions right */}
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6 lg:flex lg:gap-6">
        {/* LEFT: hamburger only < lg. On lg+, logo+wordmark. */}
        <div className="flex items-center justify-start gap-3">
          <MobileNav />
          <Link
            href="/"
            className="hidden shrink-0 items-center gap-2.5 lg:flex"
            aria-label="Noor-e-Flames — Home"
          >
            <Image src="/Logo.png" alt="" width={180} height={48} priority className="h-9 w-auto" />
            <span className="display text-[clamp(1rem,1.5vw,1.25rem)] font-light tracking-[0.14em]">
              Noor-e-Flames
            </span>
          </Link>
        </div>

        {/* CENTRE: on < lg, this is the logo (centred). On lg+, this becomes the nav. */}
        <div className="flex items-center justify-center lg:mx-auto">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 lg:hidden"
            aria-label="Noor-e-Flames — Home"
          >
            <Image src="/Logo.png" alt="" width={160} height={44} priority className="h-8 w-auto" />
            <span className="display hidden text-[clamp(1rem,2.6vw,1.35rem)] font-light tracking-[0.14em] sm:inline">
              Noor-e-Flames
            </span>
          </Link>
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-charcoal transition-colors hover:text-gold-deep">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* RIGHT: actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <Link
            href="/collections/all"
            aria-label="Search products"
            className="grid size-11 place-items-center text-charcoal hover:text-gold-deep"
          >
            <SearchOverlay />
          </Link>

          <Link href="/wishlist" aria-label="Wishlist" className="relative grid size-11 place-items-center text-charcoal hover:text-gold-deep">
            <Heart className="size-5" strokeWidth={1.5} />
            {mounted && wishCount > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                {wishCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => toggle(true)}
            aria-label="Open cart"
            className="relative grid size-11 place-items-center text-charcoal hover:text-gold-deep"
          >
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {mounted && count > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

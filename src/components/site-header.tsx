'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'
import MobileNav from '@/components/mobile-nav'
import { cn } from '@/lib/utils'
import SearchOverlay from '@/components/search-overlay'

/** Ikira-style trio: About / Collections / Shop.
 *  Kept short — five links here would crowd the centre and force smaller type. */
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
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        {/* LEFT — hamburger (< lg) + logo/wordmark */}
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Noor-e-Flames — Home"
          >
            <Image
              src="/Logo.png"
              alt=""
              width={180}
              height={48}
              priority
              className="h-8 w-auto sm:h-9"
            />
            <span className="display hidden text-[clamp(1rem,1.5vw,1.25rem)] font-light tracking-[0.14em] md:inline">
              Noor-e-Flames
            </span>
          </Link>
        </div>

        {/* CENTRE — links (lg+ only) */}
        <nav className="mx-auto hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-gold-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT — search + wishlist + cart. On small screens, `ml-auto`
            keeps them pinned right since the centre nav is hidden. */}
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            href="/collections/all"
            aria-label="Search products"
            className="grid size-11 place-items-center text-charcoal hover:text-gold-deep"
          >
            
          </Link>

          <SearchOverlay />

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative grid size-11 place-items-center text-charcoal hover:text-gold-deep"
          >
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

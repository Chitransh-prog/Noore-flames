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
import NavTilt from '@/components/nav-tilt'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About Us' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteHeader() {
  const [mounted, setMounted] = useState(false)
  const count = useCart((s) => s.count())
  const toggle = useCart((s) => s.toggle)
  const wishCount = useWishlist((s) => s.items.length)

  useEffect(() => setMounted(true), [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[28px] sm:top-[38px] z-50 px-2 sm:px-6 pt-1.5 sm:pt-4">
      <NavTilt>
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center rounded-[32px] sm:rounded-[40px] glass-3d">
        {/* < lg — hamburger · centred logo · actions */}
        <div className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-1 sm:gap-2 py-1.5 px-2 sm:pl-3 sm:pr-3 lg:hidden">
          <MobileNav />

          <Link href="/" aria-label="Noor-e-Flames — Home" className="flex items-center justify-center gap-1.5 min-w-0">
            <Image
              src="/Logo.png"
              alt=""
              width={140}
              height={40}
              priority
              className="h-6 w-auto sm:h-8 shrink-0"
            />
            <span className="display hidden text-[clamp(0.85rem,2vw,1.1rem)] font-light tracking-[0.12em] text-charcoal sm:inline truncate">
              Noor-e-Flames
            </span>
          </Link>

          <div className="flex items-center gap-0.5 shrink-0">
            <SearchOverlay />
            <button
              onClick={() => toggle(true)}
              aria-label="Open cart"
              className="relative grid size-9 sm:size-10 place-items-center text-charcoal hover:text-gold-deep"
            >
              <ShoppingBag className="size-4.5 sm:size-5" strokeWidth={1.5} />
              {mounted && count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* lg+ — wordmark · nav · CTA */}
        <div className="hidden w-full items-center gap-6 py-2 pl-6 pr-2 lg:flex">
          <Link href="/" aria-label="Noor-e-Flames — Home" className="flex shrink-0 items-center gap-2.5">
            <Image src="/Logo.png" alt="" width={140} height={40} priority className="h-8 w-auto" />
            <span className="display text-lg font-light tracking-[0.16em] text-charcoal">
              NOOR<span className="text-gold-deep">·</span>E<span className="text-gold-deep">·</span>FLAMES
            </span>
          </Link>

          <nav className="mx-auto flex items-center gap-8">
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

          <div className="flex items-center gap-1">
            <SearchOverlay />

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative grid size-10 place-items-center text-charcoal hover:text-gold-deep"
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
              className="relative grid size-10 place-items-center text-charcoal hover:text-gold-deep"
            >
              <ShoppingBag className="size-5" strokeWidth={1.5} />
              {mounted && count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ivory">
                  {count}
                </span>
              )}
            </button>

            <Link
              href="/collections/all"
              className={cn(
                'ml-3 flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-gold-deep',
              )}
            >
              Shop
              <ArrowRight className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
      </NavTilt>
    </header>
  )
}

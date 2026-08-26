'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/shop?category=perfumes', label: 'Perfumes' },
  { href: '/shop?category=attars', label: 'Attars' },
  { href: '/shop?category=candles', label: 'Candles' },
  { href: '/about', label: 'About' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

const SECONDARY = [
  { href: '/wishlist', label: 'Wishlist' },
  { href: '/policies/shipping', label: 'Shipping & Returns' },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // close on navigation
  useEffect(() => setOpen(false), [pathname])

  // lock scroll + escape to close
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="grid size-11 place-items-center lg:hidden"
      >
        <Menu className="size-5 text-[#181716]" strokeWidth={1.25} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#F7F4EE] px-6 py-5 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="display text-lg tracking-[0.2em] text-[#181716]">
                NOOR<span className="text-[#D4AA50]">·</span>E<span className="text-[#D4AA50]">·</span>FLAMES
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center text-[#181716]"
              >
                <X className="size-6" strokeWidth={1.25} />
              </button>
            </div>

            <nav className="mt-10 flex flex-1 flex-col overflow-y-auto">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-[#C8AE7A]/20"
                >
                  <Link href={item.href} className="block py-4">
                    <span className="display text-2xl font-light text-[#181716]">{item.label}</span>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.4 }}
                className="mt-8 flex flex-col gap-3"
              >
                {SECONDARY.map((item) => (
                  <Link key={item.href} href={item.href} className="eyebrow py-1 !text-[#7D5C1A]">
                    {item.label}
                  </Link>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mt-auto pt-8 text-xs font-light text-[#7A6F5E]"
              >
                <p>Nooreflames@gmail.com</p>
                <p className="mt-1">Najafgarh, New Delhi 110043</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

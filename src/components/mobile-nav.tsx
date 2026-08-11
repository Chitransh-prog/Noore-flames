'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV = [
  { href: '/collections/perfumes', label: 'Perfumes' },
  { href: '/collections/attars', label: 'Attars' },
  { href: '/collections/candles', label: 'Candles' },
  { href: '/collections/for-her', label: 'For Her' },
  { href: '/about', label: 'Our Story' },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open menu" className="md:hidden">
        <Menu className="size-5" strokeWidth={1.25} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ivory px-6 py-6 md:hidden"
          >
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="size-6" strokeWidth={1.25} />
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-8">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="display text-fluid-2xl">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

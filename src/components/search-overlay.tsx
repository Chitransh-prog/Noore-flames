'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useDebounce } from '@/lib/hooks/use-debounce'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'

interface Result {
  _id: string
  title: string
  slug: string
  kind: string
  tagline?: string
  variants?: { price: number }[]
  images?: any
}

export default function SearchOverlay() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(false)
  const debounced = useDebounce(q, 220)
  const inputRef = useRef<HTMLInputElement>(null)

  // focus + escape + scroll lock
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    setTimeout(() => inputRef.current?.focus(), 100)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // fetch as user types
  useEffect(() => {
    if (!open) return
    if (debounced.trim().length < 2) { setResults([]); return }
    let cancelled = false
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(debounced)}`)
      .then((r) => r.json())
      .then((data) => { if (!cancelled) setResults(data.results ?? []) })
      .catch(() => { if (!cancelled) setResults([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [debounced, open])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search products"
        className="grid size-11 place-items-center text-charcoal hover:text-gold-deep"
      >
        <Search className="size-5" strokeWidth={1.5} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[95] bg-charcoal/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-0 z-[96] flex max-h-[85vh] flex-col bg-ivory/97 backdrop-blur-md"
            >
              <div className="mx-auto flex w-full max-w-4xl items-center gap-3 px-6 pt-6">
                <Search className="size-5 text-smoke" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search perfumes, attars, candles…"
                  className="flex-1 border-none bg-transparent py-2 text-lg outline-none placeholder:text-smoke"
                  autoComplete="off"
                />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid size-11 place-items-center text-charcoal"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mx-auto w-full max-w-4xl border-t border-gold/15 px-6 py-4">
                {q.trim().length < 2 ? (
                  <div>
                    <p className="eyebrow">Try</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {['oud', 'rose', 'saffron', 'candle', 'attar', 'for her'].map((t) => (
                        <button
                          key={t}
                          onClick={() => setQ(t)}
                          className="rounded-full border border-gold/25 px-4 py-1.5 text-sm text-smoke hover:border-gold hover:text-charcoal"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : loading ? (
                  <p className="py-8 text-center text-sm text-smoke">Searching…</p>
                ) : results.length === 0 ? (
                  <p className="py-8 text-center text-sm text-smoke">
                    Nothing matches “{q}”.
                  </p>
                ) : (
                  <ul className="max-h-[60vh] divide-y divide-gold/10 overflow-y-auto">
                    {results.map((r) => (
                      <li key={r._id}>
                        <Link
                          href={`/product/${r.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-4 py-3 hover:bg-parchment/60"
                        >
                          <div className="relative size-14 shrink-0 overflow-hidden bg-parchment">
                            {r.images && (
                              <Image
                                src={urlFor(r.images).width(120).url()}
                                alt=""
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="display text-fluid-base">{r.title}</p>
                            <p className="mt-0.5 truncate text-xs text-smoke">
                              {r.kind}{r.tagline ? ` · ${r.tagline}` : ''}
                            </p>
                          </div>
                          {r.variants?.[0] && (
                            <p className="shrink-0 text-sm tnum text-charcoal">
                              {inr(Math.min(...r.variants.map((v) => v.price)))}
                            </p>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

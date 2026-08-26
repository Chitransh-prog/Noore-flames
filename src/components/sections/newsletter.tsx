'use client'

import { useState } from 'react'
import Reveal from '@/components/reveal'
import { Sparkles, Check } from 'lucide-react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="relative overflow-hidden bg-[#F7F4EE] py-28 text-[#181716]">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="eyebrow !text-[#7D5C1A]">THE ATELIER CIRCLE</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,4.2rem)] leading-tight text-[#181716]">
            ENTER THE WORLD OF <br />
            <span className="italic text-[#A98950]">NOOR-E-FLAMES</span>
          </h2>
          <div className="rule-gold mx-auto mt-6 w-28" />
          <p className="mt-6 text-base font-light leading-relaxed text-[#7A6F5E] max-w-xl mx-auto">
            Receive private invitations to new scent launches, intimate journal stories on Indian fragrance heritage, and exclusive member privileges.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          {submitted ? (
            <div className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#181716] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase">
              <Check className="size-4 text-[#D4AA50]" />
              <span>WELCOME TO THE WORLD OF NOOR-E-FLAMES</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                className="w-full rounded-full border border-[#C8AE7A]/40 bg-white px-6 py-4 text-sm text-[#181716] placeholder-[#7A6F5E]/60 focus:border-[#A98950] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#181716] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#A98950]"
              >
                <Sparkles className="size-4 text-[#D4AA50]" />
                <span>SUBSCRIBE</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
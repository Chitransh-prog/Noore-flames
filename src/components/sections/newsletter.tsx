'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await new Promise((r) => setTimeout(r, 600))
      console.log('[newsletter] TODO wire provider:', email)
      setStatus('sent')
      setEmail('')
    } catch { setStatus('error') }
  }

  return (
    <div>
      <p className="text-sm font-medium">Stay in the know</p>
      <p className="mt-1 text-xs leading-relaxed text-smoke">
        Early access to new drops and exclusive gifts.
      </p>
      <form onSubmit={submit} className="mt-3 flex items-center border-b border-charcoal/30 pb-1">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'sending' || status === 'sent'}
          placeholder="Enter email address"
          className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-smoke"
        />
        <button
          type="submit"
          disabled={status === 'sending' || status === 'sent'}
          aria-label="Subscribe"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-gold disabled:opacity-40"
        >
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </button>
      </form>
      {status === 'sent' && <p className="mt-2 text-xs text-gold-deep">Thanks — you&rsquo;re on the list.</p>}
      {status === 'error' && <p className="mt-2 text-xs text-red-700">Something went wrong. Try again.</p>}
    </div>
  )
}

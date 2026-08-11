'use client'

import { useState } from 'react'
import Script from 'next/script'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart-store'
import { inr } from '@/lib/utils'
import type { CustomerDetails } from '@/lib/commerce/types'

declare global { interface Window { Razorpay: any } }

const EMPTY: CustomerDetails = { name: '', email: '', phone: '', address: '', pincode: '' }

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart()
  const [customer, setCustomer] = useState<CustomerDetails>(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const shipping = subtotal() >= 999 || subtotal() === 0 ? 0 : 79
  const total = subtotal() + shipping

  async function pay() {
    setError('')
    if (!customer.name || !customer.email || !customer.phone || !customer.address || !customer.pincode) {
      setError('Please fill in every field.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines, customer }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Could not start checkout')

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: 'INR',
        name: 'NOOR-E-FLAMES',
        description: 'Where Fragrance Meets Flames',
        order_id: data.razorpayOrderId,
        prefill: { name: customer.name, email: customer.email, contact: customer.phone },
        theme: { color: '#C9A227' },
        handler: async (response: any) => {
          const verify = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...response, sanityOrderId: data.sanityOrderId }),
          })
          if (verify.ok) {
            clear()
            router.push(`/order/success?id=${data.orderNumber}`)
          } else {
            setError('Payment could not be verified. Please contact us before retrying.')
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      })
      rzp.open()
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  if (lines.length === 0) {
    return <p className="py-60 text-center text-smoke">Your bag is empty.</p>
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <section className="mx-auto grid max-w-5xl gap-16 px-6 pt-40 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Step 01</p>
          <h1 className="mt-2 text-4xl">Delivery Details</h1>
          <div className="mt-8 space-y-4">
            {([
              ['name', 'Full Name'], ['email', 'Email'], ['phone', 'Phone'], ['pincode', 'PIN Code'],
            ] as const).map(([key, label]) => (
              <input
                key={key}
                placeholder={label}
                value={customer[key]}
                onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })}
                className="w-full border-b border-gold/30 bg-transparent py-3 outline-none focus:border-gold"
              />
            ))}
            <textarea
              placeholder="Full Address"
              rows={3}
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              className="w-full border-b border-gold/30 bg-transparent py-3 outline-none focus:border-gold"
            />
          </div>
        </div>

        <div className="bg-parchment p-8">
          <p className="eyebrow">Order Summary</p>
          <div className="mt-6 space-y-4">
            {lines.map((l) => (
              <div key={l.productId} className="flex justify-between text-sm">
                <span>{l.title} × {l.qty}</span>
                <span>{inr(l.price * l.qty)}</span>
              </div>
            ))}
          </div>
          <div className="rule-gold my-6" />
          <div className="flex justify-between text-sm text-smoke">
            <span>Shipping</span><span>{shipping === 0 ? 'Free' : inr(shipping)}</span>
          </div>
          <div className="mt-3 flex justify-between text-lg">
            <span className="display">Total</span><span>{inr(total)}</span>
          </div>
          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
          <button
            onClick={pay}
            disabled={loading}
            className="mt-8 w-full bg-charcoal py-4 text-ivory transition-colors hover:bg-gold disabled:opacity-50"
          >
            <span className="eyebrow !text-ivory">{loading ? 'Please wait…' : 'Pay Securely'}</span>
          </button>
        </div>
      </section>
    </>
  )
}

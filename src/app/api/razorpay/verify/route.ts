import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { sanityWriteClient } from '@/lib/sanity/client'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_KEY_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'Payment gateway is not configured' }, { status: 500 })
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    sanityOrderId,
  } = await req.json()

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !sanityOrderId) {
    return NextResponse.json({ error: 'Incomplete payment payload' }, { status: 400 })
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex')

  const a = Buffer.from(expected)
  const b = Buffer.from(razorpay_signature)
  // timingSafeEqual throws on length mismatch — check first.
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b)

  if (!valid) {
    return NextResponse.json({ error: 'Signature mismatch' }, { status: 400 })
  }

  const order = await sanityWriteClient
    .patch(sanityOrderId)
    .set({ status: 'paid', razorpayPaymentId: razorpay_payment_id })
    .commit()

  const tx = sanityWriteClient.transaction()
  for (const item of (order.items ?? []) as { productId: string; qty: number }[]) {
    tx.patch(item.productId, (p) => p.dec({ stock: item.qty }))
  }
  await tx.commit()

  return NextResponse.json({ ok: true })
}

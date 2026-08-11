import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { sanityWriteClient } from '@/lib/sanity/client'

export async function POST(req: Request) {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    sanityOrderId,
  } = await req.json()

  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex')

  const valid = crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(razorpay_signature),
  )

  if (!valid) {
    return NextResponse.json({ error: 'Signature mismatch' }, { status: 400 })
  }

  const order = await sanityWriteClient
    .patch(sanityOrderId)
    .set({ status: 'paid', razorpayPaymentId: razorpay_payment_id })
    .commit()

  // Decrement stock
  const tx = sanityWriteClient.transaction()
  for (const item of (order.items ?? []) as { productId: string; qty: number }[]) {
    tx.patch(item.productId, (p) => p.dec({ stock: item.qty }))
  }
  await tx.commit()

  return NextResponse.json({ ok: true })
}

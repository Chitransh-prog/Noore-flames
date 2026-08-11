import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { sanityClient, sanityWriteClient } from '@/lib/sanity/client'
import type { CartLine, CustomerDetails } from '@/lib/commerce/types'

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(req: Request) {
  try {
    const { lines, customer }: { lines: CartLine[]; customer: CustomerDetails } = await req.json()
    if (!lines?.length) return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })

    // Re-price on the server — never trust client-side prices.
    const ids = lines.map((l) => l.productId)
    const server: { _id: string; title: string; price: number; stock: number }[] =
      await sanityClient.fetch(`*[_type == "product" && _id in $ids]{_id, title, price, stock}`, { ids })

    let subtotal = 0
    const items = lines.map((line) => {
      const match = server.find((p) => p._id === line.productId)
      if (!match) throw new Error(`Product unavailable: ${line.title}`)
      if (match.stock < line.qty) throw new Error(`Only ${match.stock} left of ${match.title}`)
      subtotal += match.price * line.qty
      return { title: match.title, productId: match._id, qty: line.qty, price: match.price }
    })

    const shipping = subtotal >= 999 ? 0 : 79
    const total = subtotal + shipping
    const orderNumber = `NEF-${Date.now().toString().slice(-8)}`

    const rzpOrder = await razorpay.orders.create({
      amount: Math.round(total * 100), // paise
      currency: 'INR',
      receipt: orderNumber,
    })

    const sanityOrder = await sanityWriteClient.create({
      _type: 'order',
      orderNumber,
      razorpayOrderId: rzpOrder.id,
      status: 'pending',
      amount: total,
      customer,
      items,
      placedAt: new Date().toISOString(),
    })

    return NextResponse.json({
      razorpayOrderId: rzpOrder.id,
      sanityOrderId: sanityOrder._id,
      orderNumber,
      amount: rzpOrder.amount,
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Checkout failed' }, { status: 400 })
  }
}

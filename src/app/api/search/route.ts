import { NextResponse } from 'next/server'
import { sanityClient } from '@/lib/sanity/client'
import { SEARCH_QUERY } from '@/lib/sanity/queries'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q')?.trim()
  if (!q || q.length < 2) return NextResponse.json({ results: [] })

  // Sanity's `match` uses * as wildcard; append it so partial words hit.
  const pattern = q.split(/\s+/).map((w) => `${w}*`).join(' ')

  try {
    const results = await sanityClient.fetch(SEARCH_QUERY, { q: pattern })
    return NextResponse.json({ results })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

/** Point a Sanity webhook here so edits go live without a redeploy. */
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get('secret')
  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const type = body?._type ?? 'product'

  // 'max' = stale-while-revalidate. Shoppers never wait on a cache miss
  // caused by the client editing copy in the Studio.
  revalidateTag(type, 'max')

  return NextResponse.json({ revalidated: true, type })
}

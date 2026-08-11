import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import CartDrawer from '@/components/cart-drawer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-cormorant',
})
const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nooreflames.com'),
  title: {
    default: 'NOOR-E-FLAMES — Where Fragrance Meets Flames',
    template: '%s | NOOR-E-FLAMES',
  },
  description:
    'Luxury perfumes, traditional attars and handcrafted scented candles, made with natural ingredients and premium essential oils.',
  openGraph: { type: 'website', siteName: 'NOOR-E-FLAMES' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <CartDrawer />
        <SiteFooter />
      </body>
    </html>
  )
}

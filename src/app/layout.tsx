import type { Metadata } from 'next'
import { Cormorant_Garamond, Lora } from 'next/font/google'
import './globals.css'
import AnnouncementBar from '@/components/announcement-bar'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import CartDrawer from '@/components/cart-drawer'
import ScrollProvider from '@/components/scroll-provider'
import GateIntro from '@/components/gate-intro'
import { cn } from "@/lib/utils";

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nooreflames.com'),
  title: {
    default: 'NOOR-E-FLAMES — Where Fragrance Meets Flames',
    template: '%s | NOOR-E-FLAMES',
  },
  description:
    'Luxury perfumes, traditional attars and handcrafted scented candles, made with natural ingredients and premium essential oils.',
  openGraph: {
    type: 'website',
    siteName: 'NOOR-E-FLAMES',
    title: 'NOOR-E-FLAMES — Where Fragrance Meets Flames',
    description:
      'Luxury perfumes, traditional attars and handcrafted scented candles from New Delhi.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lora.variable}`}>
      <body suppressHydrationWarning>
        {/* ScrollProvider mounts Lenis and the shared WebGL canvas.
            It is a Client Component, which is what makes the ssr:false
            dynamic import of CanvasRoot legal. */}
        <GateIntro />
        <ScrollProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main>{children}</main>
          <CartDrawer />
          <SiteFooter />
        </ScrollProvider>
      </body>
    </html>
  )
}

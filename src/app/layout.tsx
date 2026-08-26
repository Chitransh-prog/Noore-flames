import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import CartDrawer from '@/components/cart-drawer'
import AnnouncementBar from '@/components/announcement-bar'
import ScrollProvider from '@/components/scroll-provider'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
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
  openGraph: { type: 'website', siteName: 'NOOR-E-FLAMES' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ScrollProvider>
          <AnnouncementBar />
          <SiteHeader />
          {children}
          <CartDrawer />
          <SiteFooter />
        </ScrollProvider>
      </body>
    </html>
  )
}

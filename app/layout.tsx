import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ChatWidget } from '@/components/chat-widget'
import { PageTransition } from '@/components/page-transition'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Explore Pakistan | Discover the Land of Wonders',
  description: 'Discover the breathtaking beauty of Pakistan - from the mighty peaks of the Karakoram to ancient Mughal heritage sites. Plan your unforgettable journey through the land of wonders.',
  keywords: 'Pakistan tourism, travel Pakistan, Hunza Valley, K2, Lahore, Skardu, adventure travel, cultural tourism',
  authors: [{ name: 'Explore Pakistan' }],
  openGraph: {
    title: 'Explore Pakistan | Discover the Land of Wonders',
    description: 'Discover the breathtaking beauty of Pakistan - from the mighty peaks of the Karakoram to ancient Mughal heritage sites.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Explore Pakistan',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Explore Pakistan | Discover the Land of Wonders',
    description: 'Discover the breathtaking beauty of Pakistan',
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <ChatWidget />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

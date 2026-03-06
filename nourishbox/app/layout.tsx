// app/layout.tsx
import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { AuthProvider } from '@/components/providers/auth-provider'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NourishBox — Healthy Meal Delivery for Busy Professionals',
    template: '%s | NourishBox',
  },
  description: 'Premium, nutritionist-designed meal plans delivered to your door. Clean Eating, Weight Balance, and High Protein plans. Start your 3-month journey today.',
  keywords: ['healthy meal delivery', 'meal plan subscription', 'clean eating', 'weight loss meals', 'high protein meal plan', 'meal prep delivery'],
  authors: [{ name: 'NourishBox' }],
  creator: 'NourishBox',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'NourishBox',
    title: 'NourishBox — Healthy Meal Delivery for Busy Professionals',
    description: 'Stop deciding what to eat. Start feeling your best.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NourishBox — Healthy Meal Delivery',
    description: 'Stop deciding what to eat. Start feeling your best.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  )
}

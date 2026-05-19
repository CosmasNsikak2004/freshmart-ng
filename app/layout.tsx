import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FreshMart NG — Fresh Groceries Delivered Fast',
  description: 'Premium fresh groceries delivered in under 2 hours across Port Harcourt, Lagos & Abuja.',
  keywords: ['groceries', 'delivery', 'Nigeria', 'Port Harcourt', 'fresh food'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}

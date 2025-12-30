import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import GlobalComponents from '@/components/providers/GlobalComponents'
import AnalyticsProvider from '@/components/providers/AnalyticsProvider'

export const metadata: Metadata = {
  title: 'Latch & Lodge - Rent out your home safely and easily',
  description: 'We handle everything - from marketing and guest screening to home protection - so you don\'t have to.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AnalyticsProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <GlobalComponents />
        </AnalyticsProvider>
      </body>
    </html>
  )
}

import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ChatBot from '@/components/ChatBot'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Affordable Garage Door Fix | Professional Garage Door Services in Utah',
  description: 'Expert garage door repair, installation, and maintenance services across Utah. Same-day service available. Serving Salt Lake City, Provo, and surrounding areas.',
  keywords: 'garage door repair, garage door installation, garage door service, Utah, Salt Lake City, Provo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  )
}
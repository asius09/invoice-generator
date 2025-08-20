import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Invoice Generator - Professional Invoice Management',
  description: 'Create, manage, and export professional invoices with our easy-to-use invoice generator. Track payments and manage your business finances efficiently.',
  keywords: 'invoice generator, invoice management, business invoices, payment tracking',
  authors: [{ name: 'Invoice Generator Team' }],
  openGraph: {
    title: 'Invoice Generator - Professional Invoice Management',
    description: 'Create, manage, and export professional invoices with our easy-to-use invoice generator.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Invoice Generator - Professional Invoice Management',
    description: 'Create, manage, and export professional invoices with our easy-to-use invoice generator.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}

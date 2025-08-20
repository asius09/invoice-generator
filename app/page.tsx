'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import InvoiceGenerator from '@/components/InvoiceGenerator'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Global Invoice Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create professional invoices for international clients with multi-currency support, 
            logo customization, and global payment options.
          </p>
        </div>
        
        <InvoiceGenerator />
      </div>
    </main>
  )
}

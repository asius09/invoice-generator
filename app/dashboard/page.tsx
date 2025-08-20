'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import InvoiceDashboard from '@/components/InvoiceDashboard'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Invoice Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage and track all your invoices, view statistics, and monitor payment status.
          </p>
        </div>
        
        <InvoiceDashboard />
      </div>
    </main>
  )
}

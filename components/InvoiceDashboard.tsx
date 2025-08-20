'use client'

import { useState, useEffect } from 'react'
import { Invoice } from '@/types/invoice'
import { getInvoices } from '@/utils/storage'
import InvoiceCard from './InvoiceCard'

export default function InvoiceDashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const loadInvoices = () => {
    const storedInvoices = getInvoices()
    setInvoices(storedInvoices)
  }

  useEffect(() => {
    loadInvoices()
    
    // Listen for storage changes (in case another tab updates invoices)
    const handleStorageChange = () => {
      loadInvoices()
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const filteredInvoices = invoices.filter(invoice => {
    const matchesFilter = filter === 'all' || invoice.status === filter
    const matchesSearch = invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const totalAmount = invoices.reduce((sum, invoice) => sum + invoice.amount, 0)
  const paidAmount = invoices.filter(inv => inv.status === 'paid').reduce((sum, invoice) => sum + invoice.amount, 0)
  const unpaidAmount = invoices.filter(inv => inv.status === 'unpaid').reduce((sum, invoice) => sum + invoice.amount, 0)
  const overdueCount = invoices.filter(inv => new Date(inv.dueDate) < new Date() && inv.status === 'unpaid').length

  const stats = [
    { label: 'Total Invoices', value: invoices.length, color: 'text-blue-600' },
    { label: 'Total Amount', value: `$${totalAmount.toFixed(2)}`, color: 'text-green-600' },
    { label: 'Paid Amount', value: `$${paidAmount.toFixed(2)}`, color: 'text-green-600' },
    { label: 'Unpaid Amount', value: `$${unpaidAmount.toFixed(2)}`, color: 'text-yellow-600' },
    { label: 'Overdue', value: overdueCount, color: overdueCount > 0 ? 'text-red-600' : 'text-gray-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <dt className="text-sm font-medium text-gray-500 truncate">{stat.label}</dt>
            <dd className={`mt-1 text-2xl font-semibold ${stat.color}`}>{stat.value}</dd>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="search" className="sr-only">Search invoices</label>
            <input
              type="text"
              id="search"
              placeholder="Search by client name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              aria-label="Search invoices"
            />
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('paid')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'paid'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Paid
            </button>
            <button
              onClick={() => setFilter('unpaid')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'unpaid'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Unpaid
            </button>
          </div>
        </div>
      </div>

      {/* Invoice List */}
      <div>
        {filteredInvoices.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {invoices.length === 0 ? 'No invoices yet' : 'No invoices match your filters'}
            </h3>
            <p className="text-gray-500">
              {invoices.length === 0 
                ? 'Create your first invoice to get started!' 
                : 'Try adjusting your search or filter criteria.'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredInvoices.map((invoice) => (
              <InvoiceCard
                key={invoice.id}
                invoice={invoice}
                onInvoiceUpdated={loadInvoices}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

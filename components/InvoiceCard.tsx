'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { Invoice } from '@/types/invoice'
import { updateInvoice, deleteInvoice } from '@/utils/storage'

interface InvoiceCardProps {
  invoice: Invoice
  onInvoiceUpdated: () => void
}

export default function InvoiceCard({ invoice, onInvoiceUpdated }: InvoiceCardProps) {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleStatusToggle = async () => {
    setIsUpdating(true)
    try {
      const updatedInvoice: Invoice = {
        ...invoice,
        status: invoice.status === 'paid' ? 'unpaid' : 'paid'
      }
      updateInvoice(updatedInvoice)
      onInvoiceUpdated()
    } catch (error) {
      console.error('Error updating invoice status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this invoice?')) return
    
    setIsDeleting(true)
    try {
      deleteInvoice(invoice.id)
      onInvoiceUpdated()
    } catch (error) {
      console.error('Error deleting invoice:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleExport = () => {
    // Create a printable version of the invoice
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${invoice.clientName}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .header { text-align: center; margin-bottom: 40px; }
            .invoice-details { margin-bottom: 30px; }
            .service-details { margin-bottom: 30px; }
            .amount { font-size: 24px; font-weight: bold; margin-top: 20px; }
            .status { padding: 8px 16px; border-radius: 4px; display: inline-block; }
            .status.paid { background: #d1fae5; color: #065f46; }
            .status.unpaid { background: #fef3c7; color: #92400e; }
            @media print { body { margin: 20px; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>INVOICE</h1>
            <p>Generated on ${format(new Date(invoice.createdAt), 'PPP')}</p>
          </div>
          
          <div class="invoice-details">
            <h3>Client: ${invoice.clientName}</h3>
            <p><strong>Due Date:</strong> ${format(new Date(invoice.dueDate), 'PPP')}</p>
            <p><strong>Status:</strong> <span class="status ${invoice.status}">${invoice.status.toUpperCase()}</span></p>
          </div>
          
          <div class="service-details">
            <h3>Service Description:</h3>
            <p>${invoice.description}</p>
          </div>
          
          <div class="amount">
            <strong>Total Amount: $${invoice.amount.toFixed(2)}</strong>
          </div>
        </body>
      </html>
    `

    printWindow.document.write(invoiceHTML)
    printWindow.document.close()
    printWindow.focus()
    
    // Wait for content to load then print
    printWindow.onload = () => {
      printWindow.print()
      printWindow.close()
    }
  }

  const isOverdue = new Date(invoice.dueDate) < new Date() && invoice.status === 'unpaid'

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 transition-all duration-200 hover:shadow-md ${
      isOverdue ? 'border-red-300 bg-red-50' : ''
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {invoice.clientName}
          </h3>
          <p className="text-sm text-gray-600">
            Due: {format(new Date(invoice.dueDate), 'MMM dd, yyyy')}
          </p>
          {isOverdue && (
            <p className="text-sm text-red-600 font-medium mt-1">
              ⚠️ Overdue
            </p>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            invoice.status === 'paid' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {invoice.status === 'paid' ? 'Paid' : 'Unpaid'}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 text-sm line-clamp-2">
          {invoice.description}
        </p>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="text-2xl font-bold text-gray-900">
          ${invoice.amount.toFixed(2)}
        </div>
        <div className="text-sm text-gray-500">
          Created: {format(new Date(invoice.createdAt), 'MMM dd, yyyy')}
        </div>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={handleStatusToggle}
          disabled={isUpdating}
          className={`btn-secondary text-sm px-3 py-2 ${
            isUpdating ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          aria-label={`Mark invoice as ${invoice.status === 'paid' ? 'unpaid' : 'paid'}`}
        >
          {isUpdating ? 'Updating...' : `Mark as ${invoice.status === 'paid' ? 'Unpaid' : 'Paid'}`}
        </button>
        
        <button
          onClick={handleExport}
          className="btn-primary text-sm px-3 py-2"
          aria-label="Export invoice as PDF"
        >
          Export
        </button>
        
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Delete invoice"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}

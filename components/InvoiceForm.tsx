'use client'

import { useState } from 'react'
import { InvoiceFormData } from '@/types/invoice'
import { addInvoice } from '@/utils/storage'

interface InvoiceFormProps {
  onInvoiceCreated: () => void
}

export default function InvoiceForm({ onInvoiceCreated }: InvoiceFormProps) {
  const [formData, setFormData] = useState<InvoiceFormData>({
    clientName: '',
    description: '',
    amount: '',
    dueDate: '',
  })
  
  const [errors, setErrors] = useState<Partial<InvoiceFormData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Partial<InvoiceFormData> = {}
    
    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Client name is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number'
    }
    
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required'
    } else {
      const selectedDate = new Date(formData.dueDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date must be in the future'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      const newInvoice = {
        id: Date.now().toString(),
        clientName: formData.clientName.trim(),
        description: formData.description.trim(),
        amount: parseFloat(formData.amount),
        dueDate: formData.dueDate,
        status: 'unpaid' as const,
        createdAt: new Date().toISOString(),
      }
      
      addInvoice(newInvoice)
      
      // Reset form
      setFormData({
        clientName: '',
        description: '',
        amount: '',
        dueDate: '',
      })
      
      onInvoiceCreated()
    } catch (error) {
      console.error('Error creating invoice:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof InvoiceFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Create New Invoice
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-2">
            Client Name *
          </label>
          <input
            type="text"
            id="clientName"
            name="clientName"
            value={formData.clientName}
            onChange={(e) => handleInputChange('clientName', e.target.value)}
            className={`input-field ${errors.clientName ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder="Enter client name"
            aria-describedby={errors.clientName ? 'clientName-error' : undefined}
            required
          />
          {errors.clientName && (
            <p id="clientName-error" className="mt-1 text-sm text-red-600">
              {errors.clientName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description/Service *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className={`input-field min-h-[80px] resize-y ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder="Describe the service or work provided"
            aria-describedby={errors.description ? 'description-error' : undefined}
            required
          />
          {errors.description && (
            <p id="description-error" className="mt-1 text-sm text-red-600">
              {errors.description}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($) *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={(e) => handleInputChange('amount', e.target.value)}
            className={`input-field ${errors.amount ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            aria-describedby={errors.amount ? 'amount-error' : undefined}
            required
          />
          {errors.amount && (
            <p id="amount-error" className="mt-1 text-sm text-red-600">
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
            Due Date *
          </label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={(e) => handleInputChange('dueDate', e.target.value)}
            className={`input-field ${errors.dueDate ? 'border-red-500 focus:ring-red-500' : ''}`}
            aria-describedby={errors.dueDate ? 'dueDate-error' : undefined}
            required
          />
          {errors.dueDate && (
            <p id="dueDate-error" className="mt-1 text-sm text-red-600">
              {errors.dueDate}
            </p>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Invoice'}
          </button>
        </div>
      </form>
    </div>
  )
}

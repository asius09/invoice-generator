import { Invoice } from '@/types/invoice'

const STORAGE_KEY = 'invoices'

/**
 * Get all invoices from localStorage
 */
export const getInvoices = (): Invoice[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading invoices from localStorage:', error)
    return []
  }
}

/**
 * Save invoices to localStorage
 */
export const saveInvoices = (invoices: Invoice[]): void => {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices))
  } catch (error) {
    console.error('Error saving invoices to localStorage:', error)
  }
}

/**
 * Add a new invoice to localStorage
 */
export const addInvoice = (invoice: Invoice): void => {
  const invoices = getInvoices()
  invoices.push(invoice)
  saveInvoices(invoices)
}

/**
 * Update an existing invoice in localStorage
 */
export const updateInvoice = (updatedInvoice: Invoice): void => {
  const invoices = getInvoices()
  const index = invoices.findIndex(invoice => invoice.id === updatedInvoice.id)
  
  if (index !== -1) {
    invoices[index] = updatedInvoice
    saveInvoices(invoices)
  }
}

/**
 * Delete an invoice from localStorage
 */
export const deleteInvoice = (invoiceId: string): void => {
  const invoices = getInvoices()
  const filteredInvoices = invoices.filter(invoice => invoice.id !== invoiceId)
  saveInvoices(filteredInvoices)
}

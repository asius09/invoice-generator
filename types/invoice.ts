export interface Invoice {
  id: string
  clientName: string
  description: string
  amount: number
  dueDate: string
  status: 'paid' | 'unpaid'
  createdAt: string
}

export interface InvoiceFormData {
  clientName: string
  description: string
  amount: string
  dueDate: string
}


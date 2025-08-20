'use client'

import { useState } from 'react'
import Header from '@/components/Header'

export default function TemplatesPage() {
  const [templates] = useState([
    {
      id: '1',
      name: 'Professional Business',
      description: 'Clean, modern design suitable for corporate clients',
      preview: '🏢',
      category: 'Business'
    },
    {
      id: '2',
      name: 'Creative Agency',
      description: 'Colorful and creative design for design agencies',
      preview: '🎨',
      category: 'Creative'
    },
    {
      id: '3',
      name: 'Freelancer',
      description: 'Simple and elegant design for freelancers',
      preview: '💼',
      category: 'Freelance'
    },
    {
      id: '4',
      name: 'International',
      description: 'Multi-currency and multi-language support',
      preview: '🌍',
      category: 'Global'
    }
  ])

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Invoice Templates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from professional invoice templates designed for different business types and industries.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div key={template.id} className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">{template.preview}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{template.name}</h3>
                <p className="text-gray-600 mb-4">{template.description}</p>
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {template.category}
                </span>
              </div>
              
              <div className="space-y-3">
                <button className="btn-primary w-full">
                  Use Template
                </button>
                <button className="btn-secondary w-full">
                  Preview
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Custom Templates</h2>
          <p className="text-gray-600 mb-6">
            Need a custom template? We can create one tailored to your brand and business needs.
          </p>
          <button className="btn-primary">
            Request Custom Template
          </button>
        </div>
      </div>
    </main>
  )
}

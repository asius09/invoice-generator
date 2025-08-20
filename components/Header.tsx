'use client'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              🌍 Global Invoice Pro
            </h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a 
              href="/" 
              className="text-blue-600 font-medium px-3 py-2 rounded-md text-sm border-b-2 border-blue-600"
            >
              Invoice Generator
            </a>
            <a 
              href="/dashboard" 
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Dashboard
            </a>
            <a 
              href="/customers" 
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Customers
            </a>
            <a 
              href="/templates" 
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Templates
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

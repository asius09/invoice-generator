// Demo Data Script for Invoice Generator
// Run this in your browser console to populate the app with sample data

const demoInvoices = [
  {
    id: "1",
    clientName: "Acme Corporation",
    description: "Website redesign and development services including responsive design, SEO optimization, and content management system implementation.",
    amount: 2500.00,
    dueDate: "2024-02-15",
    status: "unpaid",
    createdAt: "2024-01-15T10:00:00.000Z"
  },
  {
    id: "2",
    clientName: "TechStart Inc",
    description: "Mobile app development for iOS and Android platforms with backend API integration and cloud hosting setup.",
    amount: 5000.00,
    dueDate: "2024-01-30",
    status: "paid",
    createdAt: "2024-01-01T14:30:00.000Z"
  },
  {
    id: "3",
    clientName: "Green Solutions",
    description: "Consulting services for sustainable business practices and environmental compliance documentation.",
    amount: 1200.00,
    dueDate: "2024-02-01",
    status: "unpaid",
    createdAt: "2024-01-20T09:15:00.000Z"
  },
  {
    id: "4",
    clientName: "Global Marketing",
    description: "Digital marketing campaign including social media management, PPC advertising, and analytics reporting.",
    amount: 1800.00,
    dueDate: "2024-01-25",
    status: "paid",
    createdAt: "2024-01-05T16:45:00.000Z"
  },
  {
    id: "5",
    clientName: "Local Restaurant",
    description: "Menu design and branding package including logo creation, business cards, and promotional materials.",
    amount: 750.00,
    dueDate: "2024-02-10",
    status: "unpaid",
    createdAt: "2024-01-18T11:20:00.000Z"
  }
];

// Function to add demo data
function addDemoData() {
  try {
    // Check if localStorage is available
    if (typeof window === 'undefined' || !window.localStorage) {
      console.error('localStorage is not available');
      return;
    }

    // Get existing invoices
    const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    
    // Add demo invoices if none exist
    if (existingInvoices.length === 0) {
      localStorage.setItem('invoices', JSON.stringify(demoInvoices));
      console.log('✅ Demo data added successfully!');
      console.log('📊 Added', demoInvoices.length, 'sample invoices');
      console.log('🔄 Refresh the page to see the demo data');
    } else {
      console.log('ℹ️  Invoices already exist in localStorage');
      console.log('📊 Current invoice count:', existingInvoices.length);
      console.log('💡 Clear localStorage first if you want to reset to demo data');
    }
  } catch (error) {
    console.error('❌ Error adding demo data:', error);
  }
}

// Function to clear all data
function clearAllData() {
  try {
    if (confirm('Are you sure you want to clear all invoice data? This cannot be undone.')) {
      localStorage.removeItem('invoices');
      console.log('🗑️  All invoice data cleared');
      console.log('🔄 Refresh the page to see the empty state');
    }
  } catch (error) {
    console.error('❌ Error clearing data:', error);
  }
}

// Function to show current data
function showCurrentData() {
  try {
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    console.log('📊 Current invoices in localStorage:', invoices);
    console.log('📈 Total count:', invoices.length);
    console.log('💰 Total amount:', invoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2));
  } catch (error) {
    console.error('❌ Error reading data:', error);
  }
}

// Add functions to window for easy access
window.addDemoData = addDemoData;
window.clearAllData = clearAllData;
window.showCurrentData = showCurrentData;

// Auto-run demo data addition
addDemoData();

console.log('🎉 Demo data script loaded!');
console.log('📝 Available commands:');
console.log('  - addDemoData()     : Add sample invoices');
console.log('  - clearAllData()    : Clear all data');
console.log('  - showCurrentData() : Show current data');

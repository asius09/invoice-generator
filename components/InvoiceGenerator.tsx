"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";

export default function InvoiceGenerator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: "",
    currency: "USD",
    logo: null as File | null,
    logoPreview: "",
    companyInfo: {
      name: "",
      address: "",
      city: "",
      country: "",
      phone: "",
      email: "",
      website: "",
      taxId: "",
    },
    customer: {
      name: "",
      email: "",
      address: "",
      city: "",
      country: "",
      phone: "",
    },
    items: [] as any[],
    paymentOptions: [] as any[],
    notes: "",
    terms: "",
  });

  const [currentItem, setCurrentItem] = useState({
    description: "",
    quantity: 1,
    unitPrice: 0,
    taxRate: 0,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const currencies = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "JPY", symbol: "¥", name: "Japanese Yen" },
    { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
    { code: "AUD", symbol: "A$", name: "Australian Dollar" },
    { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
    { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "BRL", symbol: "R$", name: "Brazilian Real" },
  ];

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Italy",
    "Spain",
    "Netherlands",
    "Belgium",
    "Switzerland",
    "Austria",
    "Sweden",
    "Norway",
    "Denmark",
    "Finland",
    "Japan",
    "China",
    "India",
    "Australia",
    "New Zealand",
    "Brazil",
    "Mexico",
    "Argentina",
    "Chile",
    "South Africa",
    "Singapore",
    "Hong Kong",
    "South Korea",
  ];

  // Steps array with all info needed for mapping
  const steps = [
    {
      id: 1,
      title: "Company Info",
      description: "Your business details",
      short: "Company",
      render: () => (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Company Information
          </h3>
          {/* Logo Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Logo
            </label>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-secondary"
              >
                Upload Logo
              </button>
              {invoiceData.logoPreview && (
                <img
                  src={invoiceData.logoPreview}
                  alt="Company Logo"
                  className="w-16 h-16 object-contain border border-gray-300 rounded"
                />
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name *
              </label>
              <input
                type="text"
                value={invoiceData.companyInfo.name}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      name: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Your Company Name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tax ID
              </label>
              <input
                type="text"
                value={invoiceData.companyInfo.taxId}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      taxId: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Tax ID / VAT Number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                value={invoiceData.companyInfo.address}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      address: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Street Address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                value={invoiceData.companyInfo.city}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      city: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country
              </label>
              <select
                value={invoiceData.companyInfo.country}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      country: e.target.value,
                    },
                  }))
                }
                className="input-field"
              >
                <option value="">Select Country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <input
                type="tel"
                value={invoiceData.companyInfo.phone}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      phone: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Phone Number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={invoiceData.companyInfo.email}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      email: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Email Address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Website
              </label>
              <input
                type="url"
                value={invoiceData.companyInfo.website}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    companyInfo: {
                      ...prev.companyInfo,
                      website: e.target.value,
                    },
                  }))
                }
                className="input-field"
                placeholder="Website URL"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Invoice Details",
      description: "Invoice number and dates",
      short: "Invoice",
      render: () => (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Invoice Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Invoice Number *
              </label>
              <input
                type="text"
                value={invoiceData.invoiceNumber}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    invoiceNumber: e.target.value,
                  }))
                }
                className="input-field"
                placeholder="INV-001"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <select
                value={invoiceData.currency}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    currency: e.target.value,
                  }))
                }
                className="input-field"
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.symbol} {currency.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={invoiceData.issueDate}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    issueDate: e.target.value,
                  }))
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date *
              </label>
              <input
                type="date"
                value={invoiceData.dueDate}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    dueDate: e.target.value,
                  }))
                }
                className="input-field"
                required
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Customer Info",
      description: "Client information",
      short: "Customer",
      render: () => (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Customer Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                value={invoiceData.customer.name}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, name: e.target.value },
                  }))
                }
                className="input-field"
                placeholder="Customer Name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={invoiceData.customer.email}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, email: e.target.value },
                  }))
                }
                className="input-field"
                placeholder="Customer Email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                value={invoiceData.customer.address}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, address: e.target.value },
                  }))
                }
                className="input-field"
                placeholder="Street Address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                value={invoiceData.customer.city}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, city: e.target.value },
                  }))
                }
                className="input-field"
                placeholder="City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country
              </label>
              <select
                value={invoiceData.customer.country}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, country: e.target.value },
                  }))
                }
                className="input-field"
              >
                <option value="">Select Country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <input
                type="tel"
                value={invoiceData.customer.phone}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    customer: { ...prev.customer, phone: e.target.value },
                  }))
                }
                className="input-field"
                placeholder="Phone Number"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "Items & Payment",
      description: "Products and payment methods",
      short: "Items",
      render: () => (
        <div className="space-y-6">
          {/* Invoice Items */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Invoice Items
            </h3>
            {/* Add Item Form */}
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={currentItem.description}
                    onChange={(e) =>
                      setCurrentItem((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="input-field"
                    placeholder="Service/Product"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Qty
                  </label>
                  <input
                    type="number"
                    value={currentItem.quantity}
                    onChange={(e) =>
                      setCurrentItem((prev) => ({
                        ...prev,
                        quantity: parseInt(e.target.value) || 1,
                      }))
                    }
                    className="input-field"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Unit Price
                  </label>
                  <input
                    type="number"
                    value={currentItem.unitPrice}
                    onChange={(e) =>
                      setCurrentItem((prev) => ({
                        ...prev,
                        unitPrice: parseFloat(e.target.value) || 0,
                      }))
                    }
                    className="input-field"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tax Rate %
                  </label>
                  <input
                    type="number"
                    value={currentItem.taxRate}
                    onChange={(e) =>
                      setCurrentItem((prev) => ({
                        ...prev,
                        taxRate: parseFloat(e.target.value) || 0,
                      }))
                    }
                    className="input-field"
                    min="0"
                    step="0.1"
                  />
                </div>
              </div>
              <button onClick={addItem} className="btn-primary mt-3 w-full">
                Add Item
              </button>
            </div>
            {/* Items List */}
            {invoiceData.items.length > 0 && (
              <div className="space-y-2">
                {invoiceData.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{item.description}</p>
                      <p className="text-sm text-gray-600">
                        {item.quantity} × {invoiceData.currency}{" "}
                        {item.unitPrice.toFixed(2)}
                        {item.taxRate > 0 && ` (${item.taxRate}% tax)`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {invoiceData.currency}{" "}
                        {(item.quantity * item.unitPrice).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Payment Options */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Payment Options
            </h3>
            <button onClick={addPaymentOption} className="btn-secondary mb-4">
              Add Payment Method
            </button>
            {invoiceData.paymentOptions.map((option) => (
              <div key={option.id} className="bg-gray-50 p-4 rounded-lg mb-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={option.method}
                    onChange={(e) =>
                      setInvoiceData((prev) => ({
                        ...prev,
                        paymentOptions: prev.paymentOptions.map((opt) =>
                          opt.id === option.id
                            ? { ...opt, method: e.target.value }
                            : opt
                        ),
                      }))
                    }
                    className="input-field"
                    placeholder="Payment Method"
                  />
                  <input
                    type="text"
                    value={option.details}
                    onChange={(e) =>
                      setInvoiceData((prev) => ({
                        ...prev,
                        paymentOptions: prev.paymentOptions.map((opt) =>
                          opt.id === option.id
                            ? { ...opt, details: e.target.value }
                            : opt
                        ),
                      }))
                    }
                    className="input-field"
                    placeholder="Account Details"
                  />
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={option.instructions}
                      onChange={(e) =>
                        setInvoiceData((prev) => ({
                          ...prev,
                          paymentOptions: prev.paymentOptions.map((opt) =>
                            opt.id === option.id
                              ? { ...opt, instructions: e.target.value }
                              : opt
                          ),
                        }))
                      }
                      className="input-field flex-1"
                      placeholder="Instructions"
                    />
                    <button
                      onClick={() => removePaymentOption(option.id)}
                      className="text-red-600 hover:text-red-800 px-2 py-1"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Notes and Terms */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={invoiceData.notes}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    notes: e.target.value,
                  }))
                }
                className="input-field min-h-[80px]"
                placeholder="Additional notes for the customer..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms & Conditions
              </label>
              <textarea
                value={invoiceData.terms}
                onChange={(e) =>
                  setInvoiceData((prev) => ({
                    ...prev,
                    terms: e.target.value,
                  }))
                }
                className="input-field min-h-[80px]"
                placeholder="Payment terms and conditions..."
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      title: "Generate",
      description: "Review and create invoice",
      short: "Generate",
      render: () => (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Review & Generate Invoice
          </h3>
          {/* Summary */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-4">
              Invoice Summary
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p>
                  <strong>Invoice #:</strong> {invoiceData.invoiceNumber}
                </p>
                <p>
                  <strong>Issue Date:</strong> {invoiceData.issueDate}
                </p>
                <p>
                  <strong>Due Date:</strong> {invoiceData.dueDate}
                </p>
                <p>
                  <strong>Currency:</strong> {invoiceData.currency}
                </p>
              </div>
              <div>
                <p>
                  <strong>Company:</strong> {invoiceData.companyInfo.name}
                </p>
                <p>
                  <strong>Customer:</strong> {invoiceData.customer.name}
                </p>
                <p>
                  <strong>Items:</strong> {invoiceData.items.length}
                </p>
                <p>
                  <strong>Payment Methods:</strong>{" "}
                  {invoiceData.paymentOptions.length}
                </p>
              </div>
            </div>
          </div>
          {/* Totals */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>
                  {invoiceData.currency} {calculateSubtotal().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>
                  {invoiceData.currency} {calculateTax().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total:</span>
                <span>
                  {invoiceData.currency} {calculateTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={generateInvoice}
            disabled={
              !invoiceData.invoiceNumber ||
              !invoiceData.customer.name ||
              invoiceData.items.length === 0
            }
            className="btn-primary w-full text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Invoice PDF
          </button>
        </div>
      ),
    },
  ];

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setInvoiceData((prev) => ({
        ...prev,
        logo: file,
        logoPreview: URL.createObjectURL(file),
      }));
    }
  };

  const addItem = () => {
    if (currentItem.description && currentItem.unitPrice > 0) {
      setInvoiceData((prev) => ({
        ...prev,
        items: [...prev.items, { ...currentItem, id: Date.now().toString() }],
      }));
      setCurrentItem({
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxRate: 0,
      });
    }
  };

  const removeItem = (id: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const addPaymentOption = () => {
    const newOption = {
      id: Date.now().toString(),
      method: "",
      details: "",
      instructions: "",
    };
    setInvoiceData((prev) => ({
      ...prev,
      paymentOptions: [...prev.paymentOptions, newOption],
    }));
  };

  const removePaymentOption = (id: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      paymentOptions: prev.paymentOptions.filter((option) => option.id !== id),
    }));
  };

  const calculateSubtotal = () => {
    return invoiceData.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );
  };

  const calculateTax = () => {
    return invoiceData.items.reduce(
      (sum, item) =>
        sum + (item.quantity * item.unitPrice * item.taxRate) / 100,
      0
    );
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return invoiceData.companyInfo.name.trim() !== "";
      case 2:
        return (
          invoiceData.invoiceNumber.trim() !== "" && invoiceData.dueDate !== ""
        );
      case 3:
        return invoiceData.customer.name.trim() !== "";
      case 4:
        return invoiceData.items.length > 0;
      default:
        return true;
    }
  };

  const generateInvoice = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoiceData.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
            .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .logo { max-width: 200px; max-height: 100px; }
            .company-info, .customer-info { margin-bottom: 30px; }
            .invoice-details { margin-bottom: 30px; }
            .items-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            .items-table th, .items-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .items-table th { background-color: #f8f9fa; }
            .totals { text-align: right; margin-bottom: 30px; }
            .payment-options { margin-bottom: 30px; }
            .notes { margin-bottom: 20px; }
            .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; }
            @media print { body { margin: 20px; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              ${
                invoiceData.logoPreview
                  ? `<img src="${invoiceData.logoPreview}" class="logo" alt="Company Logo">`
                  : ""
              }
              <h1>${invoiceData.companyInfo.name || "Your Company"}</h1>
              <p>${invoiceData.companyInfo.address}<br>
              ${invoiceData.companyInfo.city}, ${
      invoiceData.companyInfo.country
    }<br>
              Phone: ${invoiceData.companyInfo.phone}<br>
              Email: ${invoiceData.companyInfo.email}</p>
            </div>
            <div class="invoice-details">
              <h2>INVOICE</h2>
              <p><strong>Invoice #:</strong> ${invoiceData.invoiceNumber}</p>
              <p><strong>Issue Date:</strong> ${invoiceData.issueDate}</p>
              <p><strong>Due Date:</strong> ${invoiceData.dueDate}</p>
            </div>
          </div>
          
          <div class="customer-info">
            <h3>Bill To:</h3>
            <p><strong>${invoiceData.customer.name}</strong><br>
            ${invoiceData.customer.address}<br>
            ${invoiceData.customer.city}, ${invoiceData.customer.country}<br>
            Phone: ${invoiceData.customer.phone}<br>
            Email: ${invoiceData.customer.email}</p>
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Tax Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              ${invoiceData.items
                .map(
                  (item) => `
                <tr>
                  <td>${item.description}</td>
                  <td>${item.quantity}</td>
                  <td>${invoiceData.currency} ${item.unitPrice.toFixed(2)}</td>
                  <td>${item.taxRate}%</td>
                  <td>${invoiceData.currency} ${(
                    item.quantity * item.unitPrice
                  ).toFixed(2)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
          
          <div class="totals">
            <p><strong>Subtotal:</strong> ${
              invoiceData.currency
            } ${calculateSubtotal().toFixed(2)}</p>
            <p><strong>Tax:</strong> ${
              invoiceData.currency
            } ${calculateTax().toFixed(2)}</p>
            <h3><strong>Total:</strong> ${
              invoiceData.currency
            } ${calculateTotal().toFixed(2)}</h3>
          </div>
          
          ${
            invoiceData.paymentOptions.length > 0
              ? `
            <div class="payment-options">
              <h3>Payment Options:</h3>
              ${invoiceData.paymentOptions
                .map(
                  (option) => `
                <p><strong>${option.method}:</strong> ${option.details}<br>
                <em>${option.instructions}</em></p>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }
          
          ${
            invoiceData.notes
              ? `
            <div class="notes">
              <h3>Notes:</h3>
              <p>${invoiceData.notes}</p>
            </div>
          `
              : ""
          }
          
          <div class="footer">
            <p><strong>Terms & Conditions:</strong><br>
            ${
              invoiceData.terms ||
              "Payment is due within 30 days of invoice date."
            }</p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
    printWindow.focus();

    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  };

  // Render step content using steps array
  const renderStepContent = () => {
    const step = steps.find((s) => s.id === currentStep);
    return step ? step.render() : null;
  };

  // Progress step rendering helpers
  const renderMobileSteps = () => {
    // Split steps into two rows for mobile
    const firstRow = steps.slice(0, 3);
    const secondRow = steps.slice(3, 5);
    return (
      <>
        <div className="flex items-center justify-between mb-2">
          {firstRow.map((step, idx) => (
            <div key={step.id} className="flex items-center shrink-0">
              <div
                className={`flex items-center justify-center w-5 h-5 rounded-full border-2 ${
                  currentStep >= step.id
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-gray-300 border text-gray-500"
                }`}
              >
                {currentStep > step.id ? (
                  <svg
                    className="w-2.5 h-2.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span className="text-[10px]">{step.id}</span>
                )}
              </div>
              <span className="ml-1 text-[10px] font-medium text-gray-600">
                {step.short}
              </span>
              {idx < firstRow.length - 1 && (
                <div className="flex-1 h-0.5 mx-1 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between">
          {secondRow.map((step, idx) => (
            <div key={step.id} className="flex items-center shrink-0">
              <div
                className={`flex items-center justify-center w-5 h-5 rounded-full border-2 ${
                  currentStep >= step.id
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-gray-300 border text-gray-500"
                }`}
              >
                {currentStep > step.id ? (
                  <svg
                    className="w-2.5 h-2.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span className="text-[10px]">{step.id}</span>
                )}
              </div>
              <span className="ml-1 text-[10px] font-medium text-gray-600">
                {step.short}
              </span>
              {idx < secondRow.length - 1 && (
                <div className="flex-1 h-0.5 mx-1 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderTabletSteps = () => (
    <div className="flex items-center justify-center w-full">
      {steps.map((step, index) => (
        <div key={step.id} className="flex flex-1 items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex items-center justify-center rounded-full border-2",
                "size-6 text-xs shrink-0 mb-1",
                currentStep === step.id
                  ? "bg-blue-700 border-blue-700 text-white"
                  : currentStep > step.id
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-300 border text-gray-500 bg-white"
              )}
            >
              {currentStep > step.id ? (
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 20 20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 10.5l3 3 5-5"
                  />
                </svg>
              ) : (
                <span className="font-semibold">{step.id}</span>
              )}
            </div>
            <span
              className={cn(
                "block font-medium leading-tight mt-1 truncate text-center",
                "text-[12px]",
                currentStep >= step.id ? "text-blue-700" : "text-gray-600"
              )}
              title={step.title}
            >
              {step.title}
            </span>
            {step.short && (
              <span
                className="block truncate text-center text-[10px] text-gray-400 mt-0.5"
                title={step.short}
              >
                {step.short}
              </span>
            )}
          </div>
          {index < steps.length - 1 && (
            <div className="flex items-center  h-full">
              <div
                className={cn(
                  "h-1 rounded w-[32px] mx-2",
                  currentStep > step.id
                    ? "bg-blue-600"
                    : currentStep === step.id
                    ? "bg-blue-300"
                    : "bg-gray-300"
                )}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderDesktopSteps = () => (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center shrink-0">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step.id
                ? "bg-blue-600 border-blue-600 text-white"
                : "border-gray-300 border text-gray-500"
            }`}
          >
            {currentStep > step.id ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              step.id
            )}
          </div>
          <div className="ml-3">
            <p
              className={`text-sm font-medium ${
                currentStep >= step.id ? "text-blue-600" : "text-gray-500"
              }`}
            >
              {step.title}
            </p>
            <p className="text-xs text-gray-400">{step.description}</p>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-16 h-0.5 mx-4 ${
                currentStep > step.id ? "bg-blue-600" : "bg-gray-300"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6 overflow-hidden">
      {/* Progress Steps */}
      <div className="mb-6 sm:mb-8">
        {/* Mobile Progress Steps */}
        <div className="sm:hidden">{renderMobileSteps()}</div>
        {/* Tablet Progress Steps */}
        <div className="hidden sm:block lg:hidden">{renderTabletSteps()}</div>
        {/* Desktop Progress Steps */}
        <div className="hidden lg:block">{renderDesktopSteps()}</div>
      </div>

      {/* Step Content */}
      <div className="min-h-[300px] sm:min-h-[400px]">
        {renderStepContent()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6 sm:mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed order-2 sm:order-1"
        >
          Previous
        </button>

        {currentStep < steps.length ? (
          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2"
          >
            Next
          </button>
        ) : (
          <button
            onClick={generateInvoice}
            disabled={
              !invoiceData.invoiceNumber ||
              !invoiceData.customer.name ||
              invoiceData.items.length === 0
            }
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2"
          >
            Generate Invoice
          </button>
        )}
      </div>
    </div>
  );
}

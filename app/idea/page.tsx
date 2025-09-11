"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function Main() {
  const [invoiceData, setInvoiceData] = useState({
    from: "",
    to: "",
    items: [{ description: "", quantity: 1, price: 0 }],
    notes: "",
  });

  // Calculate total
  const total = invoiceData.items.reduce(
    (sum, item) =>
      sum + (Number(item.quantity) || 0) * (Number(item.price) || 0),
    0
  );

  // Handlers
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    idx?: number,
    field?: string
  ) => {
    if (typeof idx === "number" && field) {
      // Item field
      const items = [...invoiceData.items];
      items[idx] = { ...items[idx], [field]: e.target.value };
      setInvoiceData({ ...invoiceData, items });
    } else {
      setInvoiceData({ ...invoiceData, [e.target.name]: e.target.value });
    }
  };

  const handleAddItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: "", quantity: 1, price: 0 }],
    });
  };

  const handleRemoveItem = (idx: number) => {
    const items = invoiceData.items.filter((_, i) => i !== idx);
    setInvoiceData({ ...invoiceData, items });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 flex flex-col md:flex-row p-6 gap-8">
        {/* Form Area */}
        <section className="w-full md:w-1/2 bg-white rounded-lg shadow p-6 mb-8 md:mb-0">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Invoice Generator
          </h2>
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                From
              </label>
              <input
                type="text"
                name="from"
                value={invoiceData.from}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Your company or name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                To
              </label>
              <input
                type="text"
                name="to"
                value={invoiceData.to}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Client name or company"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Items
              </label>
              <div className="space-y-3">
                {invoiceData.items.map((item, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Description"
                      value={item.description}
                      onChange={(e) => handleChange(e, idx, "description")}
                      className="flex-1 border rounded px-2 py-1"
                      required
                    />
                    <input
                      type="number"
                      min={1}
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => handleChange(e, idx, "quantity")}
                      className="w-16 border rounded px-2 py-1"
                      required
                    />
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) => handleChange(e, idx, "price")}
                      className="w-24 border rounded px-2 py-1"
                      required
                    />
                    {invoiceData.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="text-red-500 hover:text-red-700 px-2"
                        aria-label="Remove item"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="text-blue-600 hover:underline text-sm"
                >
                  + Add Item
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                name="notes"
                value={invoiceData.notes}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Additional notes (optional)"
                rows={2}
              />
            </div>
          </form>
        </section>

        {/* Invoice View Area */}
        <section className="w-full md:w-1/2 bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Invoice Preview
          </h2>
          <div className="border rounded-lg p-6 bg-gray-50">
            <div className="flex justify-between mb-6">
              <div>
                <div className="font-semibold text-gray-700">From:</div>
                <div className="text-gray-900">
                  {invoiceData.from || (
                    <span className="text-gray-400">Your company</span>
                  )}
                </div>
              </div>
              <div>
                <div className="font-semibold text-gray-700">To:</div>
                <div className="text-gray-900">
                  {invoiceData.to || (
                    <span className="text-gray-400">Client</span>
                  )}
                </div>
              </div>
            </div>
            <table className="w-full mb-4">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <th className="py-2">Description</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2">Price</th>
                  <th className="py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item, idx) => (
                  <tr key={idx} className="border-b last:border-b-0">
                    <td className="py-2">
                      {item.description || (
                        <span className="text-gray-400">Item</span>
                      )}
                    </td>
                    <td className="py-2">{item.quantity}</td>
                    <td className="py-2">${Number(item.price).toFixed(2)}</td>
                    <td className="py-2">
                      $
                      {(
                        (Number(item.quantity) || 0) * (Number(item.price) || 0)
                      ).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-end mb-2">
              <div className="text-lg font-semibold">
                Total:{" "}
                <span className="text-blue-700">${total.toFixed(2)}</span>
              </div>
            </div>
            {invoiceData.notes && (
              <div className="mt-4">
                <div className="font-semibold text-gray-700">Notes:</div>
                <div className="text-gray-800">{invoiceData.notes}</div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

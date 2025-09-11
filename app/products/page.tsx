"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sku?: string;
  createdAt: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useLocalStorage<Product[]>("products", []);
  const [form, setForm] = useState<Omit<Product, "id" | "createdAt">>({
    name: "",
    description: "",
    price: 0,
    sku: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function resetForm() {
    setForm({
      name: "",
      description: "",
      price: 0,
      sku: "",
    });
    setEditingId(null);
    setError(null);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    try {
      if (editingId) {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? { ...p, ...form, sku: form.sku || undefined }
              : p
          )
        );
      } else {
        setProducts((prev) => [
          ...prev,
          {
            ...form,
            sku: form.sku || undefined,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
          },
        ]);
      }
      resetForm();
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
  }

  function handleEdit(id: string) {
    const product = products.find((p) => p.id === id);
    if (product) {
      setForm({
        name: product.name,
        description: product.description,
        price: product.price,
        sku: product.sku || "",
      });
      setEditingId(id);
      setError(null);
    }
  }

  function handleDelete(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) resetForm();
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2">Products</h1>
      <p className="text-gray-600 mb-6">
        Log and save your products. Add, edit, or remove products below.
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow p-6 mb-8 space-y-4 border"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-2">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="input-field"
            placeholder="Product Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            SKU (optional)
            <span className="block text-xs text-gray-400">
              Stock Keeping Unit — a unique code for your product (optional)
            </span>
          </label>
          <input
            type="text"
            name="sku"
            value={form.sku}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. ABC-1234"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price *
          </label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="input-field"
            placeholder="0.00"
            min={0}
            step="0.01"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="input-field"
            placeholder="Product Description"
            rows={2}
          />
        </div>
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="btn-primary"
            disabled={!form.name.trim()}
          >
            {editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow p-6 border">
        <h2 className="text-xl font-semibold mb-4">Saved Products</h2>
        {products.length === 0 ? (
          <p className="text-gray-500">No products added yet.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  SKU
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="px-2 py-2">{product.name}</td>
                  <td className="px-2 py-2">
                    {product.sku ? product.sku : <span className="text-gray-400 italic">—</span>}
                  </td>
                  <td className="px-2 py-2">${product.price.toFixed(2)}</td>
                  <td className="px-2 py-2 flex gap-2">
                    <button
                      className="btn-secondary text-xs"
                      onClick={() => handleEdit(product.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger text-xs"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}




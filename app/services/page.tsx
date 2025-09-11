"use client";

import { useState } from "react";

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  createdAt: string;
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("services");
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  const [form, setForm] = useState<Omit<Service, "id" | "createdAt">>({
    name: "",
    description: "",
    price: 0,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function saveToStorage(updated: Service[]) {
    if (typeof window !== "undefined") {
      localStorage.setItem("services", JSON.stringify(updated));
    }
  }

  function resetForm() {
    setForm({
      name: "",
      description: "",
      price: 0,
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
      setError("Service name is required.");
      return;
    }

    try {
      let updated: Service[];
      if (editingId) {
        updated = services.map((s) =>
          s.id === editingId ? { ...s, ...form } : s
        );
      } else {
        updated = [
          ...services,
          {
            ...form,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
          },
        ];
      }
      setServices(updated);
      saveToStorage(updated);
      resetForm();
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
  }

  function handleEdit(id: string) {
    const service = services.find((s) => s.id === id);
    if (service) {
      setForm({
        name: service.name,
        description: service.description,
        price: service.price,
      });
      setEditingId(id);
      setError(null);
    }
  }

  function handleDelete(id: string) {
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    saveToStorage(updated);
    if (editingId === id) resetForm();
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2 text-center">Services</h1>
      <p className="text-gray-600 mb-6 text-center">
        Add, edit, or remove your service offerings below.
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow p-6 mb-8 space-y-4 border"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          {editingId ? "Edit Service" : "Add New Service"}
        </h2>
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-2">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="input-field"
            placeholder="Service Name"
            required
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
            placeholder="Service Description"
            rows={2}
          />
        </div>
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="btn-primary"
            disabled={!form.name.trim()}
          >
            {editingId ? "Update Service" : "Add Service"}
          </button>
          {editingId && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow p-6 border">
        <h2 className="text-xl font-semibold mb-4">Saved Services</h2>
        {services.length === 0 ? (
          <p className="text-gray-500">No services added yet.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Description
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-t">
                  <td className="px-2 py-2">{service.name}</td>
                  <td className="px-2 py-2">${service.price.toFixed(2)}</td>
                  <td className="px-2 py-2">{service.description}</td>
                  <td className="px-2 py-2 flex gap-2">
                    <button
                      className="btn-secondary text-xs"
                      onClick={() => handleEdit(service.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger text-xs"
                      onClick={() => handleDelete(service.id)}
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

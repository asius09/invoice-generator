"use client";

import { useState } from "react";
import {
  IconFileInvoice,
  IconLayoutDashboard,
  IconUsers,
  IconTemplate,
  IconMenu2,
  IconBox,
  IconBriefcase,
} from "@tabler/icons-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="flex items-center space-x-2">
            <IconFileInvoice className="text-blue-600" size={28} />
            <span className="text-xl font-bold text-gray-900">Invoice Pro</span>
          </a>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-4">
            <a
              href="/"
              className="flex items-center text-blue-600 font-medium px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconFileInvoice className="mr-1" size={20} /> Generator
            </a>
            <a
              href="/dashboard"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconLayoutDashboard className="mr-1" size={20} /> Dashboard
            </a>
            <a
              href="/customers"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconUsers className="mr-1" size={20} /> Customers
            </a>
            <a
              href="/products"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconBox className="mr-1" size={20} /> Products
            </a>
            <a
              href="/services"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconBriefcase className="mr-1" size={20} /> Services
            </a>
            <a
              href="/templates"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition"
            >
              <IconTemplate className="mr-1" size={20} /> Templates
            </a>
          </nav>
          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded hover:bg-gray-100"
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
          >
            <IconMenu2 className="text-gray-700" size={28} />
          </button>
        </div>
        {/* Mobile Nav */}
        {open && (
          <nav className="md:hidden flex flex-col space-y-1 mt-2 pb-2">
            <a
              href="/"
              className="flex items-center text-blue-600 font-medium px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconFileInvoice className="mr-2" size={20} /> Generator
            </a>
            <a
              href="/dashboard"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconLayoutDashboard className="mr-2" size={20} /> Dashboard
            </a>
            <a
              href="/customers"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconUsers className="mr-2" size={20} /> Customers
            </a>
            <a
              href="/products"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconBox className="mr-2" size={20} /> Products
            </a>
            <a
              href="/services"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconBriefcase className="mr-2" size={20} /> Services
            </a>
            <a
              href="/templates"
              className="flex items-center text-gray-600 hover:text-blue-600 px-2 py-2 rounded hover:bg-blue-50 transition"
              onClick={() => setOpen(false)}
            >
              <IconTemplate className="mr-2" size={20} /> Templates
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

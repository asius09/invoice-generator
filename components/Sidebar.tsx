"use client";

import {
  IconFileInvoice,
  IconLayoutDashboard,
  IconUsers,
  IconTemplate,
  IconBox,
  IconBriefcase,
} from "@tabler/icons-react";
import { useState } from "react";
import Link from "next/link";

const sidebarLinks = [
  {
    href: "/",
    label: "Generator",
    icon: IconFileInvoice,
    activeClass: "text-blue-600 font-medium",
    defaultClass: "text-gray-700",
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: IconLayoutDashboard,
    defaultClass: "text-gray-700",
  },
  {
    href: "/customers",
    label: "Customers",
    icon: IconUsers,
    defaultClass: "text-gray-700",
  },
  {
    href: "/products",
    label: "Products",
    icon: IconBox,
    defaultClass: "text-gray-700",
  },
  {
    href: "/services",
    label: "Services",
    icon: IconBriefcase,
    defaultClass: "text-gray-700",
  },
  {
    href: "/templates",
    label: "Templates",
    icon: IconTemplate,
    defaultClass: "text-gray-700",
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <aside
      className={`${
        open ? "w-64" : "w-16"
      } bg-white border-r border-gray-200 min-h-screen flex flex-col transition-all duration-200`}
    >
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <IconFileInvoice className="text-blue-600" size={28} />
          {open && (
            <span className="text-xl font-bold text-gray-900">Invoice Pro</span>
          )}
        </div>
        <button
          className="p-1 rounded hover:bg-gray-100"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        >
          <svg
            className="w-5 h-5 text-gray-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            )}
          </svg>
        </button>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {sidebarLinks.map(
          ({ href, label, icon: Icon, activeClass, defaultClass }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center px-3 py-2 rounded transition hover:bg-blue-50 space-x-3 ${
                href === "/" ? "text-blue-600 font-medium" : "text-gray-700"
              }`}
            >
              <Icon className="mr-1" size={22} />
              {open && <span>{label}</span>}
            </Link>
          )
        )}
      </nav>
    </aside>
  );
}

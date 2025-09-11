"use client";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface Customer {
  id: string;
  name: string;
  email: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  company: string;
  createdAt: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useLocalStorage<Customer[]>(
    "customers",
    []
  );
  const [newCustomer, setNewCustomer] = useLocalStorage<{
    name: string;
    email: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    company: string;
  }>("newCustomer", {
    name: "",
    email: "",
    address: "",
    city: "",
    country: "",
    phone: "",
    company: "",
  });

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

  const addCustomer = () => {
    if (newCustomer.name && newCustomer.email) {
      const customer: Customer = {
        id: Date.now().toString(),
        ...newCustomer,
        createdAt: new Date().toISOString(),
      };
      setCustomers((prev) => [...prev, customer]);
      setNewCustomer({
        name: "",
        email: "",
        address: "",
        city: "",
        country: "",
        phone: "",
        company: "",
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4">
      <div className="text-center mb-4 sm:mb-8">
        <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
          Customer Management
        </h1>
        <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Manage your customer database, add new customers, and organize client
          information.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
        {/* Add Customer Form */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6 w-full lg:w-1/3">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Add New Customer
          </h2>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              addCustomer();
            }}
          >
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                value={newCustomer.name}
                onChange={(e) =>
                  setNewCustomer((prev) => ({ ...prev, name: e.target.value }))
                }
                className="input-field"
                placeholder="Customer Name"
                required
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                value={newCustomer.email}
                onChange={(e) =>
                  setNewCustomer((prev) => ({ ...prev, email: e.target.value }))
                }
                className="input-field"
                placeholder="Email Address"
                required
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Company
              </label>
              <input
                type="text"
                value={newCustomer.company}
                onChange={(e) =>
                  setNewCustomer((prev) => ({
                    ...prev,
                    company: e.target.value,
                  }))
                }
                className="input-field"
                placeholder="Company Name"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                value={newCustomer.address}
                onChange={(e) =>
                  setNewCustomer((prev) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
                className="input-field"
                placeholder="Street Address"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={newCustomer.city}
                  onChange={(e) =>
                    setNewCustomer((prev) => ({
                      ...prev,
                      city: e.target.value,
                    }))
                  }
                  className="input-field"
                  placeholder="City"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <select
                  value={newCustomer.country}
                  onChange={(e) =>
                    setNewCustomer((prev) => ({
                      ...prev,
                      country: e.target.value,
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
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <input
                type="tel"
                value={newCustomer.phone}
                onChange={(e) =>
                  setNewCustomer((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="input-field"
                placeholder="Phone Number"
              />
            </div>
            <button
              type="submit"
              disabled={!newCustomer.name || !newCustomer.email}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Customer
            </button>
          </form>
        </div>

        {/* Customers List */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6 w-full lg:w-2/3 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-0">
              Customer List
            </h2>
            <span className="text-xs text-gray-500">
              {customers.length} customer{customers.length !== 1 ? "s" : ""}
            </span>
          </div>
          {customers.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8">
              <div className="text-gray-400 mb-4">
                <svg
                  className="mx-auto h-10 w-10 sm:h-12 sm:w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20H2v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">
                No customers yet
              </h3>
              <p className="text-gray-500 text-sm">
                Add your first customer to get started!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-2 py-2 text-left font-semibold text-gray-700">
                      Name
                    </th>
                    <th className="px-2 py-2 text-left font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="px-2 py-2 text-left font-semibold text-gray-700 hidden md:table-cell">
                      Company
                    </th>
                    <th className="px-2 py-2 text-left font-semibold text-gray-700 hidden sm:table-cell">
                      Address
                    </th>
                    <th className="px-2 py-2 text-left font-semibold text-gray-700 hidden md:table-cell">
                      Phone
                    </th>
                    <th className="px-2 py-2 text-left font-semibold text-gray-700">
                      Added
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b last:border-b-0 hover:bg-gray-50"
                    >
                      <td className="px-2 py-2 font-medium text-gray-900">
                        {customer.name}
                      </td>
                      <td className="px-2 py-2 text-gray-600">
                        {customer.email}
                      </td>
                      <td className="px-2 py-2 text-gray-600 hidden md:table-cell">
                        {customer.company}
                      </td>
                      <td className="px-2 py-2 text-gray-600 hidden sm:table-cell">
                        {customer.address && (
                          <>
                            {customer.address}
                            {customer.city && `, ${customer.city}`}
                            {customer.country && `, ${customer.country}`}
                          </>
                        )}
                      </td>
                      <td className="px-2 py-2 text-gray-600 hidden md:table-cell">
                        {customer.phone}
                      </td>
                      <td className="px-2 py-2 text-xs text-gray-500">
                        {new Date(customer.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

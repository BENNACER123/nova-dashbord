import { useState } from "react";

import {
  Search,
  Eye,
  X,
  User,
  Mail,
  Phone,
  Calendar,
  ShoppingBag,
  DollarSign,
} from "lucide-react";

import CustomerStats from "../components/CustomerStats";
import customersData from "../data/customers";
import ordersData from "../data/orders";

const statusStyles = {
  Active: "bg-emerald-100 text-emerald-700",
  Inactive: "bg-red-100 text-red-700",
};

const statusOptions = ["All", "Active", "Inactive"];

export default function Customers() {
  const [customers] = useState(customersData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Statistics
  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active",
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === "Inactive",
  ).length;

  const totalSpending = ordersData.reduce(
    (total, order) => total + order.amount,
    0,
  );

  // Search and Filter
  const filteredCustomers = customers.filter((customer) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(searchValue) ||
      customer.email.toLowerCase().includes(searchValue) ||
      customer.id.toLowerCase().includes(searchValue);

    const matchesFilter = filter === "All" || customer.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Get Customer Orders
  function getCustomerOrders(customerEmail) {
    return ordersData.filter((order) => order.email === customerEmail);
  }

  // Get Customer Spending
  function getCustomerSpending(customerEmail) {
    return getCustomerOrders(customerEmail).reduce(
      (total, order) => total + order.amount,
      0,
    );
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-7">
        <p className="text-sm text-slate-400 mb-2">Dashboard / Customers</p>

        <h1 className="text-2xl font-bold text-slate-800">Customers</h1>

        <p className="text-sm text-slate-500 mt-1">
          Manage your customers and track their activity.
        </p>
      </div>

      {/* Statistics */}
      <CustomerStats
        totalCustomers={totalCustomers}
        activeCustomers={activeCustomers}
        inactiveCustomers={inactiveCustomers}
        totalSpending={totalSpending}
      />

      {/* Customers Table */}
      <div className="mt-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
        {/* Search and Filter */}
        <div className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              All Customers
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {filteredCustomers.length} customers found
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All Status" : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50 border-y border-slate-200">
              <tr className="text-xs uppercase text-slate-500">
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Customer ID</th>
                <th className="px-5 py-4">Joined Date</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Total Spending</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => {
                  const customerOrders = getCustomerOrders(customer.email);

                  const spending = getCustomerSpending(customer.email);

                  return (
                    <tr
                      key={customer.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-sm text-slate-800">
                          {customer.name}
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          {customer.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {customer.id}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {customer.joinedAt}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {customerOrders.length}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                        {formatCurrency(spending)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                            statusStyles[customer.status]
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => setSelectedCustomer(customer)}
                          className="p-2 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          aria-label={`View ${customer.name}`}
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="py-16 text-center">
                    <User size={35} className="mx-auto text-slate-300 mb-3" />

                    <h3 className="font-semibold text-slate-700">
                      No customers found
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-modal-title"
            className="bg-white w-full max-w-xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2
                  id="customer-modal-title"
                  className="text-lg font-bold text-slate-800"
                >
                  Customer Details
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  {selectedCustomer.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                aria-label="Close customer details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Customer Information */}
            <div className="p-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                  <User size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Name</p>
                  <p className="font-medium text-slate-800">
                    {selectedCustomer.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="font-medium text-slate-800">
                    {selectedCustomer.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <p className="font-medium text-slate-800">
                    {selectedCustomer.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                  <Calendar size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Joined Date</p>
                  <p className="font-medium text-slate-800">
                    {selectedCustomer.joinedAt}
                  </p>
                </div>
              </div>

              {/* Spending */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <ShoppingBag size={20} className="text-blue-600 mb-2" />

                  <p className="text-xs text-slate-400">Total Orders</p>

                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {getCustomerOrders(selectedCustomer.email).length}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl">
                  <DollarSign size={20} className="text-emerald-600 mb-2" />

                  <p className="text-xs text-slate-400">Total Spending</p>

                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {formatCurrency(
                      getCustomerSpending(selectedCustomer.email),
                    )}
                  </p>
                </div>
              </div>

              {/* Order History */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="font-semibold text-slate-800 mb-4">
                  Order History
                </h3>

                <div className="space-y-3">
                  {getCustomerOrders(selectedCustomer.email).length > 0 ? (
                    getCustomerOrders(selectedCustomer.email).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {order.id}
                          </p>

                          <p className="text-xs text-slate-500 mt-1">
                            {order.product}
                          </p>

                          <p className="text-xs text-slate-400 mt-1">
                            {order.date}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-slate-800">
                            {formatCurrency(order.amount)}
                          </p>

                          <span
                            className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${
                              statusStyles[order.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400 text-center py-5">
                      No orders found for this customer.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

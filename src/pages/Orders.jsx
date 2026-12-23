import { useState, useEffect } from "react";
import {
  Search,
  Eye,
  X,
  Package,
  Calendar,
  User,
  Mail,
  DollarSign,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

import OrderStats from "../components/OrderStats";
import ordersData from "../data/orders";

const statusOptions = [
  "All",
  "Pending",
  "Processing",
  "Delivered",
  "Cancelled",
];

const statusConfig = {
  Pending: {
    badge: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20",
    dot: "bg-amber-500",
  },
  Processing: {
    badge: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20",
    dot: "bg-blue-500",
  },
  Delivered: {
    badge:
      "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
    dot: "bg-emerald-500",
  },
  Cancelled: {
    badge: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
    dot: "bg-rose-500",
  },
};

export default function Orders() {
  const [orders, setOrders] = useState(ordersData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // إغلاق النافذة المنبثقة بزر Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedOrder(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Statistics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const deliveredOrders = orders.filter((o) => o.status === "Delivered").length;
  const totalRevenue = orders.reduce((total, o) => total + o.amount, 0);

  // عداد لكل حالة للـ Filter Pills
  const statusCounts = statusOptions.reduce((acc, status) => {
    acc[status] =
      status === "All"
        ? orders.length
        : orders.filter((o) => o.status === status).length;
    return acc;
  }, {});

  // Search and Filter
  const filteredOrders = orders.filter((order) => {
    const searchValue = search.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(searchValue) ||
      order.customer.toLowerCase().includes(searchValue) ||
      order.email.toLowerCase().includes(searchValue) ||
      order.product.toLowerCase().includes(searchValue);

    const matchesFilter = filter === "All" || order.status === filter;
    return matchesSearch && matchesFilter;
  });

  function updateOrderStatus(id, newStatus) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order,
      ),
    );
    setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  function clearFilters() {
    setSearch("");
    setFilter("All");
  }

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-2">
              <span className="hover:text-slate-600 cursor-pointer transition-colors">
                Dashboard
              </span>
              <ChevronRight size={14} />
              <span className="text-slate-700">Orders</span>
            </nav>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Orders
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage, track, and update your customer orders in real time.
            </p>
          </div>
        </header>

        {/* Statistics */}
        <OrderStats
          totalOrders={totalOrders}
          pendingOrders={pendingOrders}
          deliveredOrders={deliveredOrders}
          totalRevenue={totalRevenue}
        />

        {/* Orders Card */}
        <section className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          {/* Toolbar: Filter Pills + Search */}
          <div className="p-5 border-b border-slate-100 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Quick Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
                {statusOptions.map((status) => {
                  const isActive = filter === status;
                  return (
                    <button
                      key={status}
                      onClick={() => setFilter(status)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white shadow-sm"
                          : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                      }`}
                    >
                      <span>{status}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[11px] font-semibold ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white text-slate-500"
                        }`}
                      >
                        {statusCounts[status]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search ID, customer, product..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Showing{" "}
                <strong className="font-semibold text-slate-700">
                  {filteredOrders.length}
                </strong>{" "}
                of {orders.length} orders
              </span>

              {(search || filter !== "All") && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <SlidersHorizontal size={12} />
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3.5 font-semibold">Order ID</th>
                  <th className="px-6 py-3.5 font-semibold">Customer</th>
                  <th className="px-6 py-3.5 font-semibold">Product</th>
                  <th className="px-6 py-3.5 font-semibold">Date</th>
                  <th className="px-6 py-3.5 font-semibold">Amount</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 font-semibold text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => {
                    const style = statusConfig[order.status] || {
                      badge: "bg-slate-100 text-slate-600",
                      dot: "bg-slate-400",
                    };

                    return (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedOrder(order)}
                        className="group hover:bg-blue-50/30 transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-4">
                          <span className="font-mono text-xs font-semibold text-blue-600 bg-blue-50/80 px-2.5 py-1 rounded-lg">
                            {order.id}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200/80 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                              {order.customer
                                .split(" ")
                                .map((n) => n[0])
                                .slice(0, 2)
                                .join("")}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-800 truncate">
                                {order.customer}
                              </p>
                              <p className="text-xs text-slate-400 truncate mt-0.5">
                                {order.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600 max-w-[200px] truncate">
                          {order.product}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                          {order.date}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {formatCurrency(order.amount)}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${style.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                            />
                            {order.status}
                          </span>
                        </td>

                        <td
                          className="px-6 py-4 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
                            aria-label={`View ${order.id}`}
                          >
                            <Eye size={14} />
                            <span>View</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="py-20 px-4 text-center">
                      <div className="mx-auto h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                        <Package size={24} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        No matching orders found
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                        We couldn't find any orders matching your search or
                        status filter.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="mt-4 px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        Clear all filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2
                    id="order-modal-title"
                    className="text-lg font-bold text-slate-900"
                  >
                    Order Details
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      statusConfig[selectedOrder.status]?.badge ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        statusConfig[selectedOrder.status]?.dot ||
                        "bg-slate-400"
                      }`}
                    />
                    {selectedOrder.status}
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-500 mt-1">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-xl hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                aria-label="Close order details"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Amount Highlight */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 text-emerald-600 shadow-xs">
                    <DollarSign size={18} />
                  </div>
                  <span className="text-sm font-medium text-slate-600">
                    Total Amount
                  </span>
                </div>
                <span className="text-xl font-bold text-slate-900 tabular-nums">
                  {formatCurrency(selectedOrder.amount)}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/40">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <User size={14} />
                    <span>Customer</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 truncate">
                    {selectedOrder.customer}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/40">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <Calendar size={14} />
                    <span>Order Date</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {selectedOrder.date}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/40 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <Mail size={14} />
                    <span>Email Address</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 break-all">
                    {selectedOrder.email}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/40 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <Package size={14} />
                    <span>Product</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">
                    {selectedOrder.product}
                  </p>
                </div>
              </div>

              {/* Status Selector */}
              <div className="pt-4 border-t border-slate-100">
                <label
                  htmlFor="order-status"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"
                >
                  Update Order Status
                </label>
                <select
                  id="order-status"
                  value={selectedOrder.status}
                  onChange={(e) =>
                    updateOrderStatus(selectedOrder.id, e.target.value)
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-all"
                >
                  {statusOptions
                    .filter((status) => status !== "All")
                    .map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

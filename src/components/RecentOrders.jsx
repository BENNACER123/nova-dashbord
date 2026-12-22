export default function RecentOrders() {
  const orders = [
    {
      id: "#ORD-001",
      customer: "John Doe",
      product: "Sneakers",
      amount: "$89.99",
      status: "Delivered",
    },
    {
      id: "#ORD-002",
      customer: "Sarah Smith",
      product: "Watch",
      amount: "$129.99",
      status: "Pending",
    },
    {
      id: "#ORD-003",
      customer: "Michael Lee",
      product: "Backpack",
      amount: "$69.99",
      status: "Processing",
    },
    {
      id: "#ORD-004",
      customer: "Emma Wilson",
      product: "Headphones",
      amount: "$99.99",
      status: "Cancelled",
    },
    {
      id: "#ORD-005",
      customer: "David Brown",
      product: "Sneakers",
      amount: "$89.99",
      status: "Shipped",
    },
  ];

  const statusStyles = {
    Delivered: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Cancelled: "bg-red-100 text-red-700",
    Shipped: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Recent Orders</h2>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-150">
          <thead>
            <tr className="border-b border-slate-100 text-slate-500 text-sm">
              <th className="py-4 px-3 font-medium">Order ID</th>
              <th className="py-4 px-3 font-medium">Customer</th>
              <th className="py-4 px-3 font-medium">Product</th>
              <th className="py-4 px-3 font-medium">Amount</th>
              <th className="py-4 px-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <td className="py-4 px-3 text-sm font-medium text-blue-600">
                  {order.id}
                </td>

                <td className="py-4 px-3 text-sm text-slate-700">
                  {order.customer}
                </td>

                <td className="py-4 px-3 text-sm text-slate-600">
                  {order.product}
                </td>

                <td className="py-4 px-3 text-sm font-semibold text-slate-800">
                  {order.amount}
                </td>

                <td className="py-4 px-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusStyles[order.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

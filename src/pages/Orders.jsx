import { useState } from "react";
import { Search, Filter, Eye } from "lucide-react";

import ordersData from "../data/orders";

export default function Orders() {
  const [orders, setOrders] = useState(ordersData);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Orders</h1>

        <p className="text-sm text-slate-500 mt-1">
          Manage and track your customer orders.
        </p>
      </div>
    </div>
  );
}

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

import orders from "../data/orders";

const statusColors = {
  Pending: "#F59E0B",
  Processing: "#2563EB",
  Delivered: "#10B981",
  Cancelled: "#F43F5E",
};

export default function OrdersChart({ period }) {
  const data = Object.keys(statusColors).map((status) => ({
    status,
    count: orders.filter((order) => order.status === status).length,
  }));

  const totalOrders = orders.length;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Orders by Status
        </h2>

        <span className="text-xs text-slate-400">{period}</span>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
            stroke="#E2E8F0"
          />

          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />

          <YAxis
            type="category"
            dataKey="status"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#475569" }}
            width={80}
          />

          <Tooltip
            cursor={{ fill: "#F8FAFC" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              padding: "10px",
            }}
            formatter={(value) => [`${value} orders`, "Count"]}
          />

          <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={22}>
            {data.map((entry) => (
              <Cell key={entry.status} fill={statusColors[entry.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <p className="text-sm text-slate-500">Total Orders</p>
        <p className="text-sm font-semibold text-slate-800">{totalOrders}</p>
      </div>
    </div>
  );
}

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const datasets = {
  "Last 7 Days": [
    { label: "Mon", revenue: 1200 },
    { label: "Tue", revenue: 1900 },
    { label: "Wed", revenue: 1500 },
    { label: "Thu", revenue: 2400 },
    { label: "Fri", revenue: 2100 },
    { label: "Sat", revenue: 2800 },
    { label: "Sun", revenue: 2300 },
  ],
  "Last 30 Days": [
    { label: "Week 1", revenue: 8200 },
    { label: "Week 2", revenue: 9600 },
    { label: "Week 3", revenue: 8900 },
    { label: "Week 4", revenue: 11200 },
  ],
  "Last 90 Days": [
    { label: "Month 1", revenue: 28500 },
    { label: "Month 2", revenue: 31200 },
    { label: "Month 3", revenue: 35800 },
  ],
  "This Year": [
    { label: "Jan", revenue: 4000 },
    { label: "Feb", revenue: 3000 },
    { label: "Mar", revenue: 5000 },
    { label: "Apr", revenue: 4500 },
    { label: "May", revenue: 6000 },
    { label: "Jun", revenue: 5500 },
    { label: "Jul", revenue: 6400 },
    { label: "Aug", revenue: 7100 },
    { label: "Sep", revenue: 6800 },
    { label: "Oct", revenue: 7600 },
    { label: "Nov", revenue: 8200 },
    { label: "Dec", revenue: 8900 },
  ],
};

export default function RevenueChart({ period }) {
  const data = datasets[period] || datasets["Last 30 Days"];

  const totalRevenue = data.reduce((total, item) => total + item.revenue, 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Revenue Overview
          </h2>
          <p className="text-sm text-slate-500 mt-1">{period}</p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-400">Total Revenue</p>
          <p className="text-xl font-bold text-slate-800">
            ${totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E2E8F0"
          />

          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94A3B8" }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94A3B8" }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              padding: "10px",
            }}
            formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
          />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#2563EB"
            strokeWidth={3}
            fill="url(#revenueFill)"
            dot={{ r: 4, fill: "#2563EB" }}
            activeDot={{ r: 7 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

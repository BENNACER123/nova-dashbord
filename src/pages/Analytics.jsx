import { useState } from "react";
import { CalendarDays } from "lucide-react";

import AnalyticsStats from "../components/AnalyticsStats";
import RevenueChart from "../components/RevenueChart";
import OrdersChart from "../components/OrdersChart";
import TopProducts from "../components/TopProducts";
import CategoryChart from "../components/CategoryChart";
const periods = ["Last 7 Days", "Last 30 Days", "Last 90 Days", "This Year"];

export default function Analytics() {
  const [period, setPeriod] = useState("Last 30 Days");

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-slate-400 mb-2">Dashboard / Analytics</p>

          <h1 className="text-2xl font-bold text-slate-800">Analytics</h1>

          <p className="text-sm text-slate-500 mt-1">
            Track your store performance and sales.
          </p>
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2.5">
          <CalendarDays size={18} className="text-slate-400" />

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="text-sm text-slate-700 outline-none bg-transparent"
          >
            {periods.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Statistics */}
      <AnalyticsStats period={period} />

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
        <div className="xl:col-span-2">
          <RevenueChart period={period} />
        </div>

        <div>
          <OrdersChart period={period} />
        </div>
      </div>

      {/* Products and Categories */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
        <TopProducts period={period} />

        <CategoryChart period={period} />
      </div>
    </div>
  );
}

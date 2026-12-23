import { DollarSign, ShoppingBag, TrendingUp, Package } from "lucide-react";

import orders from "../data/orders";
import products from "../data/products";

export default function AnalyticsStats({ period }) {
  // Calculate Revenue
  const totalRevenue = orders
    .filter((order) => order.status === "Delivered")
    .reduce((total, order) => total + order.amount, 0);

  // Calculate Total Orders
  const totalOrders = orders.filter(
    (order) => order.status !== "Cancelled",
  ).length;

  // Calculate Average Order Value
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Calculate Total Products
  const totalProducts = products.length;

  const stats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: ShoppingBag,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Average Order Value",
      value: `$${averageOrderValue.toFixed(2)}`,
      icon: TrendingUp,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">{stat.title}</p>

              <div className={`p-2 rounded-lg ${stat.color}`}>
                <Icon size={20} />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mt-3">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

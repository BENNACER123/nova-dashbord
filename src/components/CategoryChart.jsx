import { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import products from "../data/products";

const palette = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#F43F5E",
  "#06B6D4",
];

export default function CategoryChart({ period }) {
  const data = useMemo(() => {
    const grouped = products.reduce((acc, product) => {
      const existing = acc.find((item) => item.name === product.category);

      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: product.category, value: 1 });
      }

      return acc;
    }, []);

    return grouped.sort((a, b) => b.value - a.value);
  }, []);

  const totalProducts = products.length;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Products by Category
        </h2>

        <span className="text-xs text-slate-400">{period}</span>
      </div>

      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={palette[index % palette.length]} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                padding: "10px",
              }}
              formatter={(value, name) => [
                `${value} product${value > 1 ? "s" : ""}`,
                name,
              ]}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{ fontSize: "12px", color: "#475569" }}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-sm text-slate-400 text-center py-16">
          No product categories available.
        </p>
      )}

      <div className="mt-2 pt-4 border-t border-slate-100 flex items-center justify-between">
        <p className="text-sm text-slate-500">Total Products</p>
        <p className="text-sm font-semibold text-slate-800">{totalProducts}</p>
      </div>
    </div>
  );
}

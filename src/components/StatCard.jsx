import { ArrowUpRight } from "lucide-react";
export default function StatCard({ title, value, growth, icon }) {
  const Icon = icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2>{title}</h2>

        <div className="rounded-lg bg-indigo-50 p-2">
          <Icon size={22} className="text-indigo-600" />
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
      <div className="flex items-center gap-1 text-sm font-medium text-green-600">
        <ArrowUpRight size={16} />
        <span>{growth}</span>
        <span className="text-slate-400 font-normal">vs last month</span>
      </div>
      <p className="mt-2 text-sm font-medium text-green-600">{growth}</p>
    </div>
  );
}

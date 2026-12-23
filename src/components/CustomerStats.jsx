import { Users, UserCheck, UserX, DollarSign } from "lucide-react";

export default function CustomerStats({
  totalCustomers,
  activeCustomers,
  inactiveCustomers,
  totalSpending,
}) {
  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Customers",
      value: activeCustomers,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Inactive Customers",
      value: inactiveCustomers,
      icon: UserX,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Total Spending",
      value: `$${totalSpending.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-violet-50 text-violet-600",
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

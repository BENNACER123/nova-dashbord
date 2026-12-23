export default function OrderStats({
  totalOrders,
  pendingOrders,
  deliveredOrders,
  totalRevenue,
}) {
  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
    },
    {
      title: "Total Revenue",
      value: totalRevenue,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
        >
          <p className="text-sm text-slate-500">{stat.title}</p>

          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {stat.title === "Total Revenue"
              ? `$${stat.value.toFixed(2)}`
              : stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

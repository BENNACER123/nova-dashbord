import StatCard from "../components/StatCard";
import { DollarSign, ShoppingCart, Users, Package } from "lucide-react";
import SalesChart from "../components/SalesChart";
import RecentOrders from "../components/RecentOrders";
import TopProduct from "../components/TopProducts";
export default function Dashboard() {
  const stats = [
    {
      id: 1,
      title: "Total Revenue",
      value: "$45,250",
      growth: "+12.5%",
      icon: DollarSign,
    },
    {
      id: 2,
      title: "Total Orders",
      value: "1,250",
      growth: "+8.2%",
      icon: ShoppingCart,
    },
    {
      id: 3,
      title: "Total Customers",
      value: "850",
      growth: "+5.4%",
      icon: Users,
    },
    {
      id: 4,
      title: "Total Products",
      value: "120",
      growth: "+2.1%",
      icon: Package,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            growth={stat.growth}
          />
        ))}
      </div>

      {/* Analytics Section */}
      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>

        <div>
          <TopProduct />
        </div>
      </div>

      {/* Recent Orders */}
      <RecentOrders />
    </div>
  );
}

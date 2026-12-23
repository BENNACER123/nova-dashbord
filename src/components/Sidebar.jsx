import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  CircleHelp,
  ShoppingBag,
  LogOut,
  X,
} from "lucide-react";

const navLinks = [
  { id: "dashboard", label: "Dashboard", path: "/", icon: LayoutDashboard },
  { id: "products", label: "Products", path: "/products", icon: Package },
  {
    id: "orders",
    label: "Orders",
    path: "/orders",
    icon: ShoppingCart,
  },
  { id: "customers", label: "Customers", path: "/customers", icon: Users },
  {
    id: "analytics",
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  { id: "settings", label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isAuthenticated");
    navigate("/login", { replace: true });
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col bg-slate-950 p-4 text-white transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-10 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
              <ShoppingBag size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">NOVA</h1>
              <p className="text-xs text-slate-400">Admin Dashboard</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <li key={link.id}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-3 py-3 transition-colors ${
                        isActive
                          ? "bg-indigo-600 font-medium text-white"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={20} />
                      <span>{link.label}</span>
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Help */}
        <div className="mb-6 border-t border-slate-800 pt-5">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <CircleHelp size={20} />
            <span>Help & Support</span>
          </button>
        </div>

        {/* Admin Profile */}
        <div className="mt-auto flex items-center gap-3 rounded-xl border border-slate-800 p-3">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Admin profile"
            className="h-10 w-10 rounded-full object-cover"
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Admin</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>

          <button
            type="button"
            aria-label="Logout"
            title="Logout"
            onClick={handleLogout}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}

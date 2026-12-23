import { useState } from "react";
import { User, Store, Bell, Shield, Camera, Check } from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "store", label: "Store", icon: Store },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@novastore.com",
    phone: "+213 555 000 111",
  });

  const [store, setStore] = useState({
    storeName: "NOVA",
    currency: "USD",
    timezone: "(GMT+01:00) Algiers",
  });

  const [notifications, setNotifications] = useState({
    newOrders: true,
    lowStock: true,
    customerMessages: false,
    weeklyReport: true,
  });

  function handleSave(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function toggleNotification(key) {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const notificationLabels = {
    newOrders: "New order placed",
    lowStock: "Low stock alerts",
    customerMessages: "Customer messages",
    weeklyReport: "Weekly performance report",
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-7">
        <p className="text-sm text-slate-400 mb-2">Dashboard / Settings</p>

        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>

        <p className="text-sm text-slate-500 mt-1">
          Manage your account, store, and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <nav className="lg:col-span-1">
          <ul className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 w-full whitespace-nowrap px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-slate-900 text-white shadow-sm"
                        : "text-slate-600 bg-white border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Content */}
        <div className="lg:col-span-3">
          <form
            onSubmit={handleSave}
            className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6"
          >
            {activeTab === "profile" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Profile Information
                </h2>

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src="https://i.pravatar.cc/100?img=12"
                      alt="Admin profile"
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label="Change photo"
                      className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    >
                      <Camera size={14} />
                    </button>
                  </div>

                  <div>
                    <p className="font-medium text-slate-800">{profile.name}</p>
                    <p className="text-sm text-slate-500">Administrator</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="profile-phone"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="w-full sm:w-1/2 border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "store" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Store Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="store-name"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Store Name
                    </label>
                    <input
                      id="store-name"
                      type="text"
                      value={store.storeName}
                      onChange={(e) =>
                        setStore((prev) => ({
                          ...prev,
                          storeName: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="store-currency"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Currency
                    </label>
                    <select
                      id="store-currency"
                      value={store.currency}
                      onChange={(e) =>
                        setStore((prev) => ({
                          ...prev,
                          currency: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="DZD">DZD (دج)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="store-timezone"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Timezone
                    </label>
                    <input
                      id="store-timezone"
                      type="text"
                      value={store.timezone}
                      onChange={(e) =>
                        setStore((prev) => ({
                          ...prev,
                          timezone: e.target.value,
                        }))
                      }
                      className="w-full sm:w-1/2 border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Notification Preferences
                </h2>

                <div className="divide-y divide-slate-100">
                  {Object.keys(notifications).map((key) => (
                    <div
                      key={key}
                      className="flex items-center justify-between py-4"
                    >
                      <p className="text-sm font-medium text-slate-700">
                        {notificationLabels[key]}
                      </p>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={notifications[key]}
                        aria-label={notificationLabels[key]}
                        onClick={() => toggleNotification(key)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                          notifications[key] ? "bg-blue-600" : "bg-slate-200"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            notifications[key]
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-slate-800">
                  Security
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="current-password"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Current Password
                    </label>
                    <input
                      id="current-password"
                      type="password"
                      placeholder="••••••••"
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="new-password"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      New Password
                    </label>
                    <input
                      id="new-password"
                      type="password"
                      placeholder="••••••••"
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Two-Factor Authentication
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Add an extra layer of security to your account.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Enable
                  </button>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-slate-100">
              {saved && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                  <Check size={16} />
                  Changes saved
                </span>
              )}

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

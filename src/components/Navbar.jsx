import { Search, Bell } from "lucide-react";
export default function Navbar() {
  return (
    <header className="flex h-18 items-center justify-between border-b border-slate-700 bg-slate-800 px-6">
      {/* Use <h1> instead of <title> so it displays visibly */}
      <div>
        <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">Home / Dashboard</p>
      </div>
      <div className="flex items-center gap-4">
        {/* Search wrapper must be relative */}
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-64 rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-400 placeholder:text-slate-400 placeholder:italic focus:border-slate-400 focus:bg-white focus:outline-none focus:placeholder:text-slate-300"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-300 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  );
}

"use client";

export default function Topbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="h-16 bg-white/95 backdrop-blur border-b sticky top-0 z-30">
      <div className="h-full max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="md:hidden rounded-md border px-3 py-2 text-sm"
            aria-label="Toggle sidebar"
          >
            Menu
          </button>
          <span className="font-semibold tracking-tight">Docs Portal</span>
        </div>

        <div className="flex items-center gap-3">
          <input
            placeholder="Search docs…"
            className="hidden md:block border rounded-lg px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 shadow-inner" />
        </div>
      </div>
    </header>
  );
}

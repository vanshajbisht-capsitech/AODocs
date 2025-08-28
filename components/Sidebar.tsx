"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const items = [
  { href: "/dashboard", label: "Dashboard", emoji: "📊" },
  { href: "/docs", label: "All Docs", emoji: "📚" },
  { href: "/uploads", label: "Uploaded Docs", emoji: "🗂️" },
  { href: "/settings", label: "Settings", emoji: "⚙️" },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      <aside
        className={clsx(
          "fixed md:sticky top-16 md:top-0 left-0 z-40 h-[calc(100vh-64px)] md:h-[100vh] w-72 bg-white border-r shadow-sm md:shadow-none transform transition-transform",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-4">
          <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-2">
            Navigation
          </div>
          <nav className="space-y-1">
            {items.map((it) => {
              const active = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm",
                    active
                      ? "bg-blue-50 text-blue-700 border border-blue-100"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={onClose}
                >
                  <span className="w-5">{it.emoji}</span>
                  <span>{it.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 border-t bg-white">
          <button className="w-full text-left text-sm px-3 py-2 rounded-lg border hover:bg-gray-50">
            ➕ New Document
          </button>
        </div>
      </aside>
    </>
  );
}

"use client";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useState } from "react";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Topbar onToggleSidebar={() => setOpen((s) => !s)} />

      <div className="flex">
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <main className="flex-1 min-h-[calc(100vh-64px)]">
          {/* page padding happens per-page using .page for better centering */}
          {children}
        </main>
      </div>
    </div>
  );
}

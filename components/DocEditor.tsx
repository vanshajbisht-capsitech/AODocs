"use client";

import { useState } from "react";
import Link from "next/link";

export default function DocEditor({
  initialTitle,
  initialContent,
}: {
  initialTitle?: string;
  initialContent?: string;
}) {
  const [title, setTitle] = useState(initialTitle ?? "");
  const [content, setContent] = useState(initialContent ?? "");

  return (
    <div className="space-y-4">
      {/* sticky action bar */}
      <div className="sticky top-16 z-10 bg-white/90 backdrop-blur border-b">
        <div className="page flex items-center gap-3 h-14">
          <input
            className="flex-1 text-xl md:text-2xl font-semibold bg-transparent focus:outline-none"
            placeholder="Untitled document"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border rounded-lg text-sm">Preview</button>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">
              Save (no-op)
            </button>
            <Link href="/docs" className="px-3 py-2 border rounded-lg text-sm">
              Back to list
            </Link>
          </div>
        </div>
      </div>

      {/* canvas */}
      <div className="page">
        <div className="card p-6">
          <label className="block text-sm text-gray-600 mb-2">Content</label>
          <textarea
            className="w-full min-h-[60vh] md:min-h-[70vh] rounded-lg border p-4 leading-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={`# Welcome\nWrite your documentation here...`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="text-xs text-gray-500 mt-3">Last saved: — (dummy)</div>
        </div>
      </div>
    </div>
  );
}

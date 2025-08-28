import Link from "next/link";
import { Doc } from "@/lib/dummyData";

export default function DocCard({ doc }: { doc: Doc }) {
  return (
    <div className="border rounded-lg bg-white p-4 hover:shadow-sm transition">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">{doc.title}</h3>
        <span className="text-xs text-gray-500">{doc.status}</span>
      </div>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{doc.summary}</p>
      <div className="mt-4 flex gap-3 text-sm">
        <Link className="text-blue-600 hover:underline" href={`/docs/${doc.id}`}>
          View
        </Link>
        <Link className="text-gray-700 hover:underline" href={`/studio/docs/${doc.id}/edit`}>
          Edit
        </Link>
      </div>
    </div>
  );
}

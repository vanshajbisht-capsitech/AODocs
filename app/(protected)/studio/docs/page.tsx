import DocCard from "@/components/DocCard";
import { docs } from "@/lib/dummyData";
import Link from "next/link";

export default function DocsListPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">All Documents</h1>
        <div className="space-x-2">
          <button className="px-3 py-2 border rounded-md">New</button>
          <button className="px-3 py-2 border rounded-md">Import</button>
          <Link href="/uploads" className="px-3 py-2 border rounded-md">Uploads</Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {docs.map((doc) => (
          <DocCard key={doc.id} doc={doc} />
        ))}
      </div>
    </div>
  );
}

import DocCard from "@/components/DocCard";
import { docs } from "@/lib/dummyData";

export default function PublicDocsListPage() {
  return (
    <div className="page py-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Documentation</h1>
        <p className="text-gray-600 mt-1">Browse all public guides and references.</p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {docs.map((doc) => (
          <DocCard key={doc.id} doc={doc} />
        ))}
      </div>
    </div>
  );
}

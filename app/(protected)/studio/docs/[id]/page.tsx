import { notFound } from "next/navigation";
import { docs } from "@/lib/dummyData";
import MarkdownViewer from "@/components/MarkdownViewer";
import Link from "next/link";

export default function ViewDocPage({ params }: { params: { id: string } }) {
  const doc = docs.find((d) => d.id === params.id);
  if (!doc) return notFound();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{doc.title}</h1>
          <div className="text-sm text-gray-500">
            {doc.status.toUpperCase()} • Updated {doc.updatedAt}
          </div>
        </div>
        <div className="space-x-2">
          <Link href={`/studio/docs/${doc.id}/edit`} className="px-3 py-2 border rounded-md">
            Edit
          </Link>
          <Link href="/docs" className="px-3 py-2 border rounded-md">Back</Link>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6">
        <MarkdownViewer content={doc.content} />
      </div>
    </div>
  );
}

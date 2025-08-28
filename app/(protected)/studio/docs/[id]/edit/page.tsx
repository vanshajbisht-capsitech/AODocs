import { notFound } from "next/navigation";
import { docs } from "@/lib/dummyData";
import DocEditor from "@/components/DocEditor";

export default function EditDocPage({ params }: { params: { id: string } }) {
  const doc = docs.find((d) => d.id === params?.id);
  if (!doc) return notFound();

  return (
    <div className="py-4">
      <div className="page">
        <h1 className="text-2xl font-semibold mb-4">Edit: {doc.title}</h1>
      </div>
      <DocEditor initialTitle={doc.title} initialContent={doc.content} />
    </div>
  );
}

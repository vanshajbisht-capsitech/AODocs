import Link from "next/link";
import { docs, uploads } from "@/lib/dummyData";
import { auth } from "@/lib/auth";
import UserProfile from "@/components/UserProfile";

export default async function DashboardPage() {
  const session = await auth();
  const published = docs.filter((d) => d.status === "published").length;
  const drafts = docs.filter((d) => d.status === "draft").length;

  return (
    <div className="page py-6">
      {session && <UserProfile session={session} />}

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Stat label="Published" value={published} />
        <Stat label="Drafts" value={drafts} />
        <Stat label="Uploads" value={uploads.length} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Recent Documents</h2>
            <Link href="/docs" className="text-sm text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          <ul className="divide-y">
            {docs.slice(0, 5).map((d) => (
              <li key={d.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{d.title}</div>
                  <div className="text-xs text-gray-500">Updated {d.updatedAt}</div>
                </div>
                <div className="space-x-3 text-sm">
                  <Link href={`/docs/${d.id}`} className="text-blue-600">View</Link>
                  <Link href={`/studio/docs/${d.id}/edit`} className="text-gray-700">Edit</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="font-semibold mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/docs" className="border rounded-lg py-3 text-center">Browse Docs</Link>
            <button className="border rounded-lg py-3">⬆️ Upload</button>
            <button className="border rounded-lg py-3">⭐ Starred</button>
            <button className="border rounded-lg py-3">📑 Templates</button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-5">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-3xl font-semibold mt-1">{value}</div>
    </div>
  );
}

import { uploads } from "@/lib/dummyData";

export default function UploadsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Uploaded Docs</h1>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4">File</th>
              <th className="text-left py-3 px-4">Size</th>
              <th className="text-left py-3 px-4">Uploaded</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {uploads.map((f) => (
              <tr key={f.id} className="border-t">
                <td className="py-3 px-4">{f.name}</td>
                <td className="py-3 px-4">{f.size}</td>
                <td className="py-3 px-4">{f.uploadedAt}</td>
                <td className="py-3 px-4 text-right">
                  <button className="px-3 py-1 border rounded-md text-xs">Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <button className="px-4 py-2 border rounded-md">Upload (dummy)</button>
      </div>
    </div>
  );
}

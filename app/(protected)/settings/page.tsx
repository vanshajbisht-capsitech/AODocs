export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <section className="bg-white border rounded-lg p-6 space-y-6">
        <div>
          <h2 className="font-semibold mb-2">Workspace</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Name</label>
              <input className="w-full border rounded-md px-3 py-2" defaultValue="My Docs Site" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Visibility</label>
              <select className="w-full border rounded-md px-3 py-2">
                <option>Private</option>
                <option>Public (read-only)</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Branding</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Primary Color</label>
              <input type="color" defaultValue="#2563eb" className="h-10 w-16 border rounded" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Logo</label>
              <button className="border rounded-md px-3 py-2 w-full text-left">Upload (dummy)</button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
            Save (no-op)
          </button>
        </div>
      </section>
    </div>
  );
}

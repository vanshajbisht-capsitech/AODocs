import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="flex items-center justify-between">
          <div className="text-xl font-semibold">Docs Portal</div>
          <nav className="space-x-4 text-sm">
            <a className="hover:underline" href="#features">Features</a>
            <a className="hover:underline" href="#examples">Examples</a>
            <a className="hover:underline" href="#faq">FAQ</a>
          </nav>
        </header>

        <section className="mt-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
              Build beautiful documentation, fast.
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              A clean, GitBook-style workspace to create, edit, and publish your
              product knowledge — with zero setup.
            </p>
            <div className="mt-8 space-x-3">
              {session ? (
                <Link
                  href="/dashboard"
                  className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
                  >
                    Get Started
                  </Link>
                  <Link
                    href="/login"
                    className="px-6 py-3 rounded-lg border font-medium hover:bg-gray-50"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>

            <div id="features" className="mt-14 grid sm:grid-cols-3 gap-4">
              <Feature title="Live editor" desc="Markdown-friendly editor with preview." />
              <Feature title="Organize" desc="Tags, search and quick actions." />
              <Feature title="Publish" desc="Shareable, read-only pages." />
            </div>
          </div>

          <div className="bg-white border rounded-2xl shadow-sm p-6">
            <div className="h-80 rounded-lg border bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">📘</div>
                <div className="text-gray-500">
                  Clean, distraction-free reading experience
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="examples" className="mt-20">
          <h2 className="text-2xl font-semibold mb-4">What you can build</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card title="Getting Started" />
            <Card title="Design System" />
            <Card title="API Conventions" />
          </div>
        </section>

        <footer id="faq" className="mt-20 py-8 text-sm text-gray-500 border-t">
          © {new Date().getFullYear()} Docs Portal. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-4 rounded-lg border bg-white">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600 mt-1">{desc}</div>
    </div>
  );
}

function Card({ title }: { title: string }) {
  return (
    <div className="p-5 rounded-lg border bg-white">
      <div className="font-medium">{title}</div>
      <div className="text-sm text-gray-500 mt-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </div>
    </div>
  );
}

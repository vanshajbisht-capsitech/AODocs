// Simple, dependency-free "viewer": treats #, ##, ### as headings and keeps paragraphs.
// (It's intentionally minimal to avoid external libs.)
export default function MarkdownViewer({ content }: { content: string }) {
  const lines = content.split("\n").map((l) => l.trim());
  return (
    <article className="prose max-w-none">
      {lines.map((line, i) => {
        if (line.startsWith("### ")) return <h3 key={i}>{line.slice(4)}</h3>;
        if (line.startsWith("## ")) return <h2 key={i}>{line.slice(3)}</h2>;
        if (line.startsWith("# ")) return <h1 key={i}>{line.slice(2)}</h1>;
        if (line === "") return <br key={i} />;
        return <p key={i}>{line}</p>;
      })}
    </article>
  );
}

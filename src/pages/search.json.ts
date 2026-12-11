import { getCollection } from "astro:content";

// Build-time full-text search index: one entry per post with plain-text body.
function toPlainText(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> text
    .replace(/`{1,3}[^`]*`{1,3}/g, " ") // code
    .replace(/[#>*_~|-]+/g, " ") // markdown marks
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  const index = posts.map((p) => ({
    title: p.data.title,
    url: `/blog/${p.id}/`,
    date: p.data.date.toISOString().slice(0, 10),
    tags: p.data.tags,
    text: toPlainText(p.body ?? ""),
  }));
  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

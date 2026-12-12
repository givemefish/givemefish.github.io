import { getCollection } from "astro:content";
import { plainText, isoDateTaipei } from "../lib/text";


export async function GET() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  const index = posts.map((p) => ({
    title: p.data.title,
    url: `/blog/${p.id}/`,
    date: isoDateTaipei(p.data.date),
    tags: p.data.tags,
    text: plainText(p.body ?? ""),
  }));
  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

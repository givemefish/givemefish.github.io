// Shared text/date helpers so every list, page and index shows the same thing.

// The Threads footnote appended to each synced post body. It is rendered
// once, centrally, in the post page meta line — never inside excerpts,
// descriptions or the search index.
const THREADS_FOOTNOTE =
  /\n*-{3,}\s*\n*\*原文發表於 \[Threads\]\([^)]*\)\*\s*$/;

export function stripThreadsFootnote(md: string): string {
  return md.replace(THREADS_FOOTNOTE, "").trimEnd();
}

export function plainText(md: string): string {
  return stripThreadsFootnote(md)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> text
    .replace(/`{1,3}[^`]*`{1,3}/g, " ") // code
    .replace(/^\s{0,3}#{1,6}\s+/gm, "") // headings
    .replace(/^\s{0,3}>\s?/gm, "") // blockquotes
    .replace(/^\s*-{3,}\s*$/gm, " ") // horizontal rules
    .replace(/(\*\*|__|\*|_|~~)/g, "") // emphasis marks
    .replace(/\s+/g, " ")
    .trim();
}

export function excerpt(md: string, length = 90): string {
  const text = plainText(md);
  return text.length > length ? text.slice(0, length) + "…" : text;
}

// All displayed dates use Asia/Taipei, the timezone the posts were written in.
export function fmtDate(d: Date): string {
  return d.toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Taipei",
  });
}

// YYYY-MM-DD in Asia/Taipei (toISOString would give the UTC date, which is
// one day earlier for posts written before 08:00 Taipei time).
export function isoDateTaipei(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
}

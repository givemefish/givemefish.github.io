// 全文搜尋關鍵字標示：在原始純文字上不分大小寫比對，
// 收集並合併重疊區間後才做 HTML escaping 並插入 <mark>，
// 不對已生成的 HTML 二次替換，避免破壞標籤結構。

export const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function highlight(text, terms) {
  const lower = text.toLowerCase();
  const intervals = [];
  for (const t of terms) {
    if (!t) continue;
    const needle = t.toLowerCase();
    let i = lower.indexOf(needle);
    while (i >= 0) {
      intervals.push([i, i + needle.length]);
      i = lower.indexOf(needle, i + 1);
    }
  }
  if (intervals.length === 0) return esc(text);

  intervals.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged = [intervals[0]];
  for (const [start, end] of intervals.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  let out = "";
  let pos = 0;
  for (const [start, end] of merged) {
    out += esc(text.slice(pos, start));
    out += `<mark>${esc(text.slice(start, end))}</mark>`;
    pos = end;
  }
  out += esc(text.slice(pos));
  return out;
}

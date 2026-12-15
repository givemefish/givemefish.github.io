import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";


// Synced posts end with a "原文發表於 Threads" footnote. The post page
// already shows that link once in its meta line, so strip the footnote
// (and its preceding rule) at render time.
function remarkStripThreadsFootnote() {
  const textOf = (node) =>
    node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");
  return (tree) => {
    const kids = tree.children ?? [];
    for (let i = kids.length - 1; i >= 0; i--) {
      if (kids[i].type === "paragraph" && textOf(kids[i]).includes("原文發表於")) {
        kids.splice(i, 1);
        if (i > 0 && kids[i - 1].type === "thematicBreak") kids.splice(i - 1, 1);
        break;
      }
    }
  };
}

export default defineConfig({
  site: "https://givemefish.github.io",
  integrations: [sitemap()],
  markdown: { remarkPlugins: [remarkStripThreadsFootnote] },
  // GitHub App 無法修改 workflow 檔，沿用舊 workflow 的上傳路徑
  outDir: "./dist",
});

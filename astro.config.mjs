import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://givemefish.github.io",
  integrations: [sitemap()],
  // GitHub App 無法修改 workflow 檔，沿用舊 workflow 的上傳路徑
  outDir: "./docs/.vitepress/dist",
});

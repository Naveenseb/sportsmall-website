import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sportsmallktm.in",
  trailingSlash: "always",
  // Inline the (small, gzip ~10 KB) stylesheet into each page: removes the render-blocking CSS request
  build: { inlineStylesheets: "always" },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/404/") && !page.endsWith("/404.html"),
      changefreq: "weekly",
      lastmod: new Date("2026-12-08"),
      serialize(item) {
        if (item.url === "https://sportsmallktm.in/") {
          item.priority = 1.0;
        } else if (
          item.url === "https://sportsmallktm.in/products/" ||
          item.url === "https://sportsmallktm.in/find-us/"
        ) {
          item.priority = 0.9;
        } else if (item.url.startsWith("https://sportsmallktm.in/products/")) {
          item.priority = 0.85;
        } else {
          item.priority = 0.8;
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

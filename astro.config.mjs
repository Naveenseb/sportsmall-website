import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sportsmallktm.in",
  trailingSlash: "always",
  integrations: [
    sitemap({
      changefreq: "weekly",
      lastmod: new Date("2026-12-07"),
      serialize(item) {
        if (item.url === "https://sportsmallktm.in/") {
          item.priority = 1.0;
        } else if (
          item.url === "https://sportsmallktm.in/products/" ||
          item.url === "https://sportsmallktm.in/find-us/"
        ) {
          item.priority = 0.9;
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

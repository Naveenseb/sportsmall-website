# Sports Mall Kottayam Website

Official website for **Sports Mall** (`sportsmallktm.in`) — Lal Bahadur Shastri Rd, Baker Hill, Kottayam, Keralam 686001.

## Tech Stack
- **Astro 5** (Static Multi-Page Build)
- **Tailwind CSS v4**
- **Self-hosted `@fontsource/barlow-condensed` & `@fontsource/inter`** (no render-blocking font requests)
- **Optimized WebP & SVG images** with explicit dimensions
- **`@astrojs/sitemap`** & JSON-LD (`WebSite`, `SportingGoodsStore`, `BreadcrumbList`, `ItemList`, `CollectionPage`, `FAQPage`)

## Pages
- `/` — Landing page (`Home`)
- `/products/` — Global product search + interactive 18 sports categories & product group filters
- `/products/<sport>/` — Dedicated SEO pages for all 18 categories with sub-category tabs, brand filters & WhatsApp links
- `/about/` — Brand story & audience pillars
- `/find-us/` — Store address, landmark, live Google Map & hours
- `/404.html` — Custom 404 page

## Analytics (Optional)
Set `PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in your deployment environment to activate Google Analytics 4. Outbound `call_click`, `whatsapp_click`, and `directions_click` events are pushed to `window.dataLayer` / `gtag` automatically.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

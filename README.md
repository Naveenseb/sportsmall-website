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
Each platform turns on only when its variable is set in the deployment environment (see `.env.example`):

| Variable | Platform |
| --- | --- |
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 |
| `PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools verification |
| `PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity |
| `PUBLIC_META_PIXEL_ID` | Meta (Facebook/Instagram) Pixel |
| `PUBLIC_FB_DOMAIN_VERIFICATION` | Meta Business domain verification |

Google Search Console verification is hard-coded in `BaseLayout.astro`. Taps on Call, WhatsApp and Directions are sent as `call_click`, `whatsapp_click` and `directions_click` to GA4 and Clarity, and as `Contact` to the Meta Pixel.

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

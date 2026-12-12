import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blog posts live in src/content/blog/*.md — one Markdown file per post.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    /** Used for the meta description and the card excerpt (aim for 140–160 characters). */
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Sports Mall Kottayam"),
    /** Short label shown on cards, e.g. "Buying guide". */
    category: z.string(),
    /** Slug of the related sport in src/data/sports.ts — links the post to that product page. */
    sport: z.string().optional(),
    /** Path to an image in /public, e.g. /images/cricket-gear.webp */
    cover: z.string(),
    coverAlt: z.string(),
    coverWidth: z.number().default(672),
    coverHeight: z.number().default(594),
    /** Drafts are left out of the blog list, sitemap and build. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

import type { APIRoute } from "astro";
import { SPORTS_CATEGORIES, getSportCatalog } from "../data/sports";

// Static search index for the Products page search box.
// Served as a separate file so the Products HTML stays small; the page
// fetches it only when a visitor starts searching.
export const GET: APIRoute = () => {
  const index = SPORTS_CATEGORIES.flatMap((sport) => {
    const cat = getSportCatalog(sport.slug);
    return cat.items.map((item) => {
      const fallbackImg = cat.subCategoryImages?.[item.subCategory];
      return {
        sportSlug: sport.slug,
        sportName: sport.name,
        brand: item.brand,
        name: item.name,
        subCategory: item.subCategory,
        variants: item.variants,
        image: item.image ?? fallbackImg?.image ?? null,
        imageWidth: item.imageWidth ?? fallbackImg?.width ?? 800,
        imageHeight: item.imageHeight ?? fallbackImg?.height ?? 600,
      };
    });
  });

  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};

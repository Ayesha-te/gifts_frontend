import type { MetadataRoute } from "next";
import { categories, cities, gifts, occasions } from "@/lib/data";
import { guides } from "@/lib/content";
import { people, readyGifts } from "@/lib/shop";
import { policies } from "@/lib/policies";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "daily"),
    page("/gifts", 0.9, "daily"),
    page("/occasions", 0.8),
    page("/guides", 0.6),
    ...guides.map((g) => ({ ...page(`/guides/${g.slug}`, 0.6, "monthly"), lastModified: g.published })),
    ...categories.map((c) => page(`/category/${c.slug}`, 0.9)),
    page("/delivery", 0.8),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.5, "monthly"),
    page("/customise", 0.8),
    page("/faq", 0.5, "monthly"),
    ...policies.map((p) => page(`/${p.slug}`, 0.3, "monthly")),
    ...people.map((p) => page(`/for/${p.slug}`, 0.8)),
    ...readyGifts.map((g) => ({ ...page(`/gifts/${g.slug}`, 0.8), images: [absoluteUrl(`/shop/${g.slug}.webp`)] })),
    ...occasions.map((o) => page(`/occasions/${o.slug}`, 0.8)),
    ...cities.map((c) => page(`/delivery/${c.slug}`, 0.8)),
    ...gifts.map((g) => page(`/gifts/${g.slug}`, 0.7)),
  ];
}

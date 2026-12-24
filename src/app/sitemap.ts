import type { MetadataRoute } from "next";
import { cities, gifts, occasions } from "@/lib/data";
import { policies } from "@/lib/policies";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "daily"),
    page("/gifts", 0.9, "daily"),
    page("/occasions", 0.8),
    page("/delivery", 0.8),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.5, "monthly"),
    page("/customise", 0.8),
    page("/faq", 0.5, "monthly"),
    ...policies.map((p) => page(`/${p.slug}`, 0.3, "monthly")),
    ...occasions.map((o) => page(`/occasions/${o.slug}`, 0.8)),
    ...cities.map((c) => page(`/delivery/${c.slug}`, 0.8)),
    ...gifts.map((g) => page(`/gifts/${g.slug}`, 0.7)),
  ];
}

import type { Metadata } from "next";
import { Suspense } from "react";
import GiftBrowser from "@/components/GiftBrowser";
import GiftCard from "@/components/GiftCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { gifts } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Gifts Online in Dubai | Flowers, Cakes, Hampers & Personalised Gifts",
  description:
    "Browse birthday gifts, flower boxes, celebration cakes, luxury hampers and personalised presents with same-day delivery in Dubai and Sharjah and next-day across the UAE.",
  alternates: { canonical: "/gifts" },
};

export default function GiftsPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Gift collection",
          itemListElement: gifts.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/gifts/${g.slug}`),
            name: g.name,
          })),
        }}
      />
      <Breadcrumbs items={[{ name: "Shop Gifts", href: "/gifts" }]} />
      <header className="mt-8 mb-12 max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">Gifts for every heart</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Hand-picked flowers, cakes, hampers and keepsakes, each wrapped in our signature linen and ribbon and
          delivered across Dubai, Sharjah and the UAE.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {gifts.map((g) => (
              <GiftCard key={g.slug} gift={g} />
            ))}
          </div>
        }
      >
        <GiftBrowser />
      </Suspense>
    </div>
  );
}

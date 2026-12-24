import type { Metadata } from "next";
import CategoryChips from "@/components/CategoryChips";
import GiftCard from "@/components/GiftCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getGifts } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personalised Gifts in Pakistan | T-shirts, Mugs, Caps & Keychains",
  description:
    "Custom T-shirts, polos, mugs, caps, keychains, name plates and coasters with your name and design, delivered across Pakistan.",
  alternates: { canonical: "/gifts" },
};

export default async function GiftsPage() {
  const gifts = await getGifts();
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
      <header className="mt-6 mb-8 max-w-2xl">
        <h1 className="display text-4xl sm:text-5xl">Personalised gifts</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          T-shirts, mugs, caps, keychains, name plates, totes and diaries, made with your name and design.
        </p>
      </header>
      <CategoryChips />
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {gifts.map((g, i) => <GiftCard key={g.slug} gift={g} priority={i < 4} />)}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import GiftCard from "@/components/GiftCard";
import GiftFinder from "@/components/GiftFinder";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getGifts } from "@/lib/catalog";
import { readyGifts } from "@/lib/shop";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personalised Gifts Online in Pakistan | Name Mugs, Shirts & More",
  description: "Name mugs, desi T-shirts, truck art name plates, totes, diaries and keychains. Add a name in English or Urdu and order on WhatsApp, delivered across Pakistan.",
  alternates: { canonical: "/gifts" },
};

export default async function GiftsPage() {
  const blanks = await getGifts();
  return (
    <div className="container-x py-8 md:py-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Personalised gifts", itemListElement: readyGifts.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/gifts/${g.slug}`), name: g.title })) }} />
      <Breadcrumbs items={[{ name: "All gifts", href: "/gifts" }]} />
      <h1 className="display mt-5 mb-6 text-4xl sm:text-5xl">All gifts</h1>
      <GiftFinder />
      <section className="pt-20">
        <h2 className="display text-3xl sm:text-4xl">Start with a blank one</h2>
        <p className="mt-2 text-lg text-muted">Choose the product and design everything yourself.</p>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-5">{blanks.map((g) => <GiftCard key={g.slug} gift={g} />)}</div>
      </section>
    </div>
  );
}

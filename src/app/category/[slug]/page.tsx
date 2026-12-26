import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryChips from "@/components/CategoryChips";
import GiftCard from "@/components/GiftCard";
import JsonLd from "@/components/JsonLd";
import { getGifts } from "@/lib/catalog";
import { categorySeo } from "@/lib/content";
import { readyGifts } from "@/lib/shop";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import { categories } from "@/lib/data";
import { absoluteUrl, ogImages } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((x) => x.slug === slug);
  if (!cat) return {};
  const seo = categorySeo[cat.slug];
  return { title: seo.title, description: seo.text.slice(0, 155), alternates: { canonical: `/category/${cat.slug}` }, openGraph: { images: ogImages, title: seo.title, url: `/category/${cat.slug}` } };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((x) => x.slug === slug);
  if (!cat) notFound();
  const seo = categorySeo[cat.slug];
  const list = (await getGifts()).filter((g) => g.category === cat.slug);
  const ready = readyGifts.filter((g) => list.some((b) => b.slug === g.product));
  return (
    <div className="container-x py-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: seo.heading,
          itemListElement: ready.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/gifts/${g.slug}`), name: g.title })),
        }}
      />
      <Breadcrumbs items={[{ name: "All gifts", href: "/gifts" }, { name: cat.name, href: `/category/${cat.slug}` }]} />
      <header className="mt-6 mb-8 max-w-2xl">
        <h1 className="display text-4xl sm:text-5xl">{seo.heading}</h1>
        <p className="mt-4 text-lg text-muted">{seo.text}</p>
      </header>
      <CategoryChips current={cat.slug} />
      <div className={`mt-7 ${shopGrid}`}>{ready.map((g, i) => <ShopCard key={g.slug} gift={g} priority={i < 4} />)}</div>
      <section className="pt-16">
        <h2 className="display text-3xl">Start with a blank one</h2>
        <div className={`mt-6 ${shopGrid}`}>{list.map((g) => <GiftCard key={g.slug} gift={g} />)}</div>
      </section>
    </div>
  );
}

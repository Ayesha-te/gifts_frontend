import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryChips from "@/components/CategoryChips";
import GiftCard from "@/components/GiftCard";
import JsonLd from "@/components/JsonLd";
import { getGifts } from "@/lib/catalog";
import { categorySeo } from "@/lib/content";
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
  return (
    <div className="container-x py-10 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: seo.heading,
          itemListElement: list.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/gifts/${g.slug}`), name: g.name })),
        }}
      />
      <Breadcrumbs items={[{ name: "Shop Gifts", href: "/gifts" }, { name: cat.name, href: `/category/${cat.slug}` }]} />
      <header className="mt-6 mb-8 max-w-2xl">
        <h1 className="display text-4xl sm:text-5xl">{seo.heading}</h1>
        <p className="mt-4 text-lg text-muted">{seo.text}</p>
      </header>
      <CategoryChips current={cat.slug} />
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {list.map((g, i) => <GiftCard key={g.slug} gift={g} priority={i < 4} />)}
      </div>
    </div>
  );
}

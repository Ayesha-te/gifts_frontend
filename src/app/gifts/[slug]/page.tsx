import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadyOrder from "@/components/ReadyOrder";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import { readyGifts, shopImage } from "@/lib/shop";
import ProductGallery from "@/components/ProductGallery";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { categories, cities, formatPrice, gifts, occasions, photo } from "@/lib/data";
import { getGifts } from "@/lib/catalog";
import { productSeo } from "@/lib/content";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return [...gifts, ...readyGifts].map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ready = readyGifts.find((g) => g.slug === slug);
  if (ready) {
    const description = `${ready.blurb} Add a name in English or Urdu, see it first, and order on WhatsApp. Delivered across Pakistan.`;
    return { title: `${ready.title} | Personalised Gift in Pakistan`, description, alternates: { canonical: `/gifts/${slug}` }, openGraph: { title: ready.title, description, url: `/gifts/${slug}`, images: [{ url: shopImage(ready), width: 800, height: 800 }] } };
  }
  const gift = (await getGifts()).find((g) => g.slug === slug);
  if (!gift) return {};
  return {
    title: productSeo[gift.slug]?.title ?? `${gift.name} with Your Name or Design in Pakistan`,
    description: `${gift.short} Design it online, preview it, and get it delivered across Pakistan.`,
    alternates: { canonical: `/gifts/${gift.slug}` },
    openGraph: { title: gift.name, description: gift.description, url: `/gifts/${gift.slug}`, images: [{ url: photo(gift.image) }] },
  };
}

export default async function GiftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getGifts();
  const ready = readyGifts.find((g) => g.slug === slug);
  if (ready) {
    const base = all.find((g) => g.slug === ready.product);
    const price = base?.price ?? 0;
    const more = readyGifts.filter((g) => g !== ready).map((g) => ({ g, score: g.who.filter((w) => ready.who.includes(w)).length + (g.print.replace("-dark", "") === ready.print.replace("-dark", "") ? 5 : 0) + (g.product === ready.product ? 1 : 0) })).sort((a, b) => b.score - a.score).slice(0, 4);
    return (
      <div className="container-x py-8 md:py-10">
        {price > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: ready.title, description: ready.blurb, sku: ready.slug, image: absoluteUrl(shopImage(ready)), brand: { "@type": "Brand", name: site.name }, offers: { "@type": "Offer", url: absoluteUrl(`/gifts/${slug}`), priceCurrency: "PKR", price, availability: "https://schema.org/InStock", seller: { "@id": absoluteUrl("/#store") } } }} />}
        <Breadcrumbs items={[{ name: "All gifts", href: "/gifts" }, { name: ready.title, href: `/gifts/${slug}` }]} />
        <ReadyOrder gift={ready} price={formatPrice(price)} />
        <section className="pt-20">
          <h2 className="display text-3xl">You might also like</h2>
          <div className={`mt-6 ${shopGrid}`}>{more.map(({ g }) => <ShopCard key={g.slug} gift={g} />)}</div>
        </section>
      </div>
    );
  }
  const gift = all.find((g) => g.slug === slug);
  if (!gift) notFound();

  const category = categories.find((c) => c.slug === gift.category)!;
  const related = readyGifts.filter((g) => g.product === gift.slug);
  const message = `Assalam o Alaikum! I'd like to order the "${gift.name}" (${formatPrice(gift.price)}).\n\nRecipient name:\nArea / city:\nDelivery date:\nCard message:`;

  return (
    <div className="container-x py-12 md:py-16">
      {gift.price > 0 && <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: gift.name,
          description: gift.description,
          sku: gift.slug,
          category: category.name,
          image: [photo(gift.image), photo(gift.image2)],
          brand: { "@type": "Brand", name: site.legalName },
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/gifts/${gift.slug}`),
            priceCurrency: "PKR",
            price: gift.price,
            availability: "https://schema.org/InStock",
            areaServed: "PK",
            seller: { "@id": absoluteUrl("/#store") },
          },
        }}
      />}
      <Breadcrumbs
        items={[
          { name: "Shop Gifts", href: "/gifts" },
          { name: gift.name, href: `/gifts/${gift.slug}` },
        ]}
      />
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={gift.images ?? [gift.image, gift.image2]} name={gift.name} />
        <div>
          <Link href={`/category/${category.slug}`} className="eyebrow hover:text-ink">
            {category.name}
          </Link>
          <h1 className="display mt-4 text-5xl">{productSeo[gift.slug]?.heading ?? gift.name}</h1>
          <p className="mt-5 heading text-3xl text-ink">{formatPrice(gift.price)}</p>
          <p className="mt-1 text-xs text-muted">You approve the price and design before we print.</p>
          <p className="mt-8 text-lg leading-relaxed text-muted">{productSeo[gift.slug]?.text ?? gift.description}</p>

          <div className="mt-8 rounded-lg border border-ink/10 bg-white/60 p-6">
            <h2 className="eyebrow">What you can choose</h2>
            <ul className="mt-4 space-y-2.5">
              {gift.includes.map((i) => (
                <li key={i} className="flex items-start gap-3 text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/customise?product=${gift.slug}`} className="btn btn-primary flex-1">
              Start designing
            </Link>
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            {[
              ["Delivery", "Across Pakistan"],
              ["Made", "To your design"],
              ["Payment", "Agreed on WhatsApp"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-ice/70 p-4">
                <dt className="text-xs text-cobalt ">{k}</dt>
                <dd className="mt-1 text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-t border-ink/10 pt-8 text-sm text-muted">
            <p>
              Perfect for:{" "}
              {gift.occasions.map((o, i) => {
                const occ = occasions.find((x) => x.slug === o)!;
                return (
                  <span key={o}>
                    {i > 0 && ", "}
                    <Link href={`/occasions/${o}`} className="text-ink underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt">
                      {occ.name}
                    </Link>
                  </span>
                );
              })}
            </p>
            <p className="mt-3">
              Delivered to:{" "}
              {cities.slice(0, 5).map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link href={`/delivery/${c.slug}`} className="text-ink underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt">
                    {c.name}
                  </Link>
                </span>
              ))}{" "}
              and <Link href="/delivery" className="text-ink underline decoration-cobalt/40 underline-offset-4">more</Link>.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="display text-4xl">Ready designs</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 grid-cols-2 lg:grid-cols-4">
            {related.map((g) => (
              <ShopCard key={g.slug} gift={g} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import GiftCard from "@/components/GiftCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { categories, cities, formatPrice, gifts, occasions, photo } from "@/lib/data";
import { getDesigns, getGifts } from "@/lib/catalog";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return gifts.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const gift = (await getGifts()).find((g) => g.slug === slug);
  if (!gift) return {};
  return {
    title: `${gift.name} – ${formatPrice(gift.price)} | Personalised Gifts Dubai`,
    description: `${gift.short} ${"Delivered across the UAE."} Design it online.`,
    alternates: { canonical: `/gifts/${gift.slug}` },
    openGraph: { title: gift.name, description: gift.description, url: `/gifts/${gift.slug}`, images: [{ url: photo(gift.image) }] },
  };
}

export default async function GiftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getGifts();
  const gift = all.find((g) => g.slug === slug);
  if (!gift) notFound();
  const designs = await getDesigns(gift.slug);
  const themes = [...new Set(designs.map((d) => d.theme))];

  const category = categories.find((c) => c.slug === gift.category)!;
  const related = all.filter((g) => g.slug !== gift.slug && g.occasions.some((o) => gift.occasions.includes(o))).slice(0, 4);
  const message = `Hello! I'd like to order the "${gift.name}" (${formatPrice(gift.price)}).\n\nRecipient name:\nArea / city:\nDelivery date:\nCard message:`;

  return (
    <div className="container-x py-12 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: gift.name,
          description: gift.description,
          sku: gift.slug,
          category: category.name,
          image: [photo(gift.image), photo(gift.image2)],
          brand: { "@type": "Brand", name: site.legalName },
          offers: gift.price > 0 ? {
            "@type": "Offer",
            url: absoluteUrl(`/gifts/${gift.slug}`),
            priceCurrency: "AED",
            price: gift.price,
            availability: "https://schema.org/InStock",
            areaServed: "AE",
            seller: { "@id": absoluteUrl("/#store") },
          } : undefined,
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Shop Gifts", href: "/gifts" },
          { name: gift.name, href: `/gifts/${gift.slug}` },
        ]}
      />
      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-[1fr_5.5rem] gap-3 sm:grid-cols-[1fr_7rem] lg:sticky lg:top-44 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-cream">
            <Photo id={gift.image} alt={gift.name} priority sizes="(min-width: 1024px) 42vw, 80vw" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-2 ring-gold ring-offset-2 ring-offset-ivory">
              <Photo id={gift.image} alt="" sizes="112px" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo id={gift.image2} alt={`${gift.name} detail`} sizes="112px" />
            </div>
          </div>
        </div>
        <div>
          <Link href={`/gifts?category=${category.slug}`} className="eyebrow hover:text-plum">
            {category.name}
          </Link>
          <h1 className="display mt-4 text-5xl">{gift.name}</h1>
          <p className="mt-5 font-serif text-3xl text-ink">{formatPrice(gift.price)}</p>
          <p className="mt-1 text-xs text-muted">We confirm the final price and delivery date before printing.</p>
          <p className="mt-8 text-lg leading-relaxed text-muted">{gift.description}</p>

          <div className="mt-8 rounded-[1.5rem] border border-plum/10 bg-white/60 p-6">
            <h2 className="eyebrow">What you can choose</h2>
            <ul className="mt-4 space-y-2.5">
              {gift.includes.map((i) => (
                <li key={i} className="flex items-start gap-3 text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/customise?product=${gift.slug}`} className="btn btn-primary flex-1">
              Customise it
            </Link>
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            {[
              ["Delivery", "Across the UAE"],
              ["Made", "To your design"],
              ["Payment", "Card, Apple Pay or cash"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-cream/70 p-4">
                <dt className="text-[0.65rem] tracking-[0.2em] text-gold uppercase">{k}</dt>
                <dd className="mt-1 text-plum">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-t border-plum/10 pt-8 text-sm text-muted">
            <p>
              Perfect for:{" "}
              {gift.occasions.map((o, i) => {
                const occ = occasions.find((x) => x.slug === o)!;
                return (
                  <span key={o}>
                    {i > 0 && ", "}
                    <Link href={`/occasions/${o}`} className="text-plum underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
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
                  <Link href={`/delivery/${c.slug}`} className="text-plum underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                    {c.name}
                  </Link>
                </span>
              ))}{" "}
              and <Link href="/delivery" className="text-plum underline decoration-gold/40 underline-offset-4">more</Link>.
            </p>
          </div>
        </div>
      </div>

      {themes.length > 0 && (
        <section className="mt-28">
          <h2 className="display text-4xl">Ready designs</h2>
          {themes.map((theme) => (
            <div key={theme} className="mt-10">
              <h3 className="eyebrow">{theme.replaceAll("_", " ")}</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {designs.filter((d) => d.theme === theme).map((d) => (
                  <Link key={d.id} href={`/customise?product=${gift.slug}&theme=${theme}`} className="overflow-hidden rounded-2xl bg-cream">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.image} alt={`${gift.name}, ${theme.replaceAll("_", " ")} design ${d.number}`} loading="lazy" className="aspect-square w-full object-cover" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="display text-4xl">You may also love</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((g) => (
              <GiftCard key={g.slug} gift={g} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

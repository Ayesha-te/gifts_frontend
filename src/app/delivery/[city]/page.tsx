import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GiftCard from "@/components/GiftCard";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { cities, occasions } from "@/lib/data";
import { getGifts } from "@/lib/catalog";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  return {
    title: `Gift Delivery in ${c.name} | Personalised T-shirts, Mugs & More`,
    description: `Send personalised gifts in ${c.name}. Add a name or your own design. Delivery in ${c.days} working days after you approve the design.`,
    alternates: { canonical: `/delivery/${c.slug}` },
    openGraph: { title: `Gift delivery in ${c.name}`, url: `/delivery/${c.slug}` },
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const picks = (await getGifts()).slice(0, 4);

  const cityFaqs = [
    {
      q: `How fast is gift delivery in ${c.name}?`,
      a: `Delivery to ${c.name} usually takes ${c.days} working days after you approve the design.`,
    },
    {
      q: `How much does delivery to ${c.name} cost?`,
      a: `The charge depends on your order. We confirm it on WhatsApp before you pay.`,
    },
    {
      q: `Which areas of ${c.name} do you cover?`,
      a: `We deliver to all of ${c.name}, including ${c.areas.slice(0, 5).join(", ")} and more.`,
    },
  ];

  return (
    <div className="container-x py-12 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Gift delivery",
          name: `Gift delivery in ${c.name}`,
          provider: { "@id": absoluteUrl("/#store"), name: site.legalName },
          areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "Country", name: "Pakistan" } },
          url: absoluteUrl(`/delivery/${c.slug}`),
        }}
      />
      <Breadcrumbs items={[{ name: "Delivery", href: "/delivery" }, { name: c.name, href: `/delivery/${c.slug}` }]} />
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <header>
          <p lang="ur" className="font-arabic text-2xl text-gold">{c.urdu}</p>
          <h1 className="display mt-3 text-5xl sm:text-6xl">
            Gift delivery in {c.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{c.intro}</p>
          <a
            href={whatsappLink(`Hello! I'd like to send a gift in ${c.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-8"
          >
            <WhatsAppIcon /> Send a gift in {c.name}
          </a>
        </header>
        <aside className="self-start rounded-[2rem] bg-plum p-8 text-ivory">
          <dl className="space-y-5">
            <div>
              <dt className="text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Delivery</dt>
              <dd className="mt-1 font-serif text-2xl">{c.days} working days</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Printing</dt>
              <dd className="mt-1 font-serif text-2xl">After you approve the design</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Delivery charge</dt>
              <dd className="mt-1 font-serif text-2xl">Confirmed before you pay</dd>
            </div>
          </dl>
          <h2 className="mt-8 text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Areas we cover</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {c.areas.map((a) => (
              <li key={a} className="rounded-full border border-ivory/20 px-3 py-1 text-xs text-ivory/80">{a}</li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="mt-24">
        <h2 className="display text-4xl">Popular gifts in {c.name}</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((g) => (
            <GiftCard key={g.slug} gift={g} />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {occasions.map((o) => (
            <Link key={o.slug} href={`/occasions/${o.slug}`} className="rounded-full border border-plum/15 px-4 py-2 text-sm text-plum hover:border-plum">
              {o.name} gifts in {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="display text-center text-4xl">{c.name} delivery FAQ</h2>
        <div className="mt-10">
          <Faq items={cityFaqs} />
        </div>
      </section>

      <nav aria-label="Other cities" className="mt-20 text-center text-sm text-muted">
        We also deliver to{" "}
        {cities
          .filter((x) => x.slug !== c.slug)
          .map((x, i, arr) => (
            <span key={x.slug}>
              <Link href={`/delivery/${x.slug}`} className="text-plum underline decoration-gold/40 underline-offset-4">
                {x.name}
              </Link>
              {i < arr.length - 1 ? ", " : "."}
            </span>
          ))}
      </nav>
    </div>
  );
}

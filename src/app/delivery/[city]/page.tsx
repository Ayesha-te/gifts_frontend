import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GiftCard from "@/components/GiftCard";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { cities, gifts, occasions } from "@/lib/data";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  const speed = c.sameDay ? "Same-Day" : "Next-Day";
  return {
    title: `${speed} Gift Delivery in ${c.name} | Birthday Gifts, Flowers & Hampers`,
    description: `Send birthday gifts, flowers, cakes and hampers in ${c.name}. ${
      c.sameDay ? `Same-day delivery when you order by ${c.cutoff}.` : "Next-day delivery."
    } ${c.fee}. Hand-wrapped by Hadiya.`,
    alternates: { canonical: `/delivery/${c.slug}` },
    openGraph: { title: `Gift delivery in ${c.name}`, url: `/delivery/${c.slug}` },
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const picks = (c.sameDay ? gifts.filter((g) => g.sameDay) : gifts).slice(0, 4);

  const cityFaqs = [
    {
      q: `How fast is gift delivery in ${c.name}?`,
      a: c.sameDay
        ? `Orders confirmed by ${c.cutoff} are delivered the same day in ${c.name}. Later orders arrive the next morning.`
        : `We deliver to ${c.name} the next day for orders confirmed by 6 pm, with a delivery window of your choice.`,
    },
    {
      q: `How much does delivery to ${c.name} cost?`,
      a: `Delivery in ${c.name}: ${c.fee}. Every gift includes wrapping and a handwritten card.`,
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
          areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
          url: absoluteUrl(`/delivery/${c.slug}`),
        }}
      />
      <Breadcrumbs items={[{ name: "Delivery", href: "/delivery" }, { name: c.name, href: `/delivery/${c.slug}` }]} />
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <header>
          <p lang="ar" className="font-arabic text-2xl text-gold">{c.arabic}</p>
          <h1 className="display mt-3 text-5xl sm:text-6xl">
            {c.sameDay ? "Same-day" : "Next-day"} gift delivery in {c.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{c.intro}</p>
          <a
            href={whatsappLink(`Hello Hadiya! I'd like to send a gift in ${c.name}.`)}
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
              <dd className="mt-1 font-serif text-2xl">{c.sameDay ? "Same day" : "Next day"}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Order by</dt>
              <dd className="mt-1 font-serif text-2xl">{c.cutoff}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.2em] text-gold-light uppercase">Fee</dt>
              <dd className="mt-1 font-serif text-2xl">{c.fee}</dd>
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

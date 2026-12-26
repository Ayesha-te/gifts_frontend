import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import Faq from "@/components/Faq";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions } from "@/lib/data";
import { occasionTips } from "@/lib/content";
import { forOccasion } from "@/lib/shop";
import { whatsappLink, ogImages } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return occasions.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const o = occasions.find((x) => x.slug === slug);
  if (!o) return {};
  return {
    title: o.title,
    description: o.intro.slice(0, 158),
    alternates: { canonical: `/occasions/${o.slug}` },
    openGraph: { images: ogImages, title: o.title, description: o.intro, url: `/occasions/${o.slug}` },
  };
}

export default async function OccasionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = occasions.find((x) => x.slug === slug);
  if (!o) notFound();
  const list = forOccasion(o.slug);

  return (
    <>
      <section style={{ backgroundColor: o.tint }}>
        <div className="container-x grid items-center gap-10 py-12 md:grid-cols-[1.3fr_1fr] md:py-16">
          <div>
            <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }, { name: o.name, href: `/occasions/${o.slug}` }]} />
            <h1 className="display mt-8 text-4xl sm:text-5xl">{o.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{o.intro}</p>
            <Link href="/customise" className="btn btn-primary mt-8 mr-3">Design your own</Link>
            <a
              href={whatsappLink(`Assalam o Alaikum! I'm looking for a ${o.name.toLowerCase()} gift.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-8"
            >
              Ask us on WhatsApp
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <Image src={o.image} alt={`${o.name} gift`} fill priority sizes="(min-width: 768px) 30vw, 90vw" className="object-contain rounded-3xl" />
          </div>
        </div>
      </section>
      <section className="container-x py-16">
        <h2 className="display text-3xl">{o.name} gift ideas</h2>
        <div className={`mt-6 ${shopGrid}`}>
          {list.map((g) => (
            <ShopCard key={g.slug} gift={g} />
          ))}
        </div>
        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="display text-3xl">Choosing a {o.name} gift</h2>
          <Faq items={occasionTips[o.slug]} />
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted">Other occasions:</span>
          {occasions
            .filter((x) => x.slug !== o.slug)
            .map((x) => (
              <Link key={x.slug} href={`/occasions/${x.slug}`} className="rounded-full border border-ink/15 px-4 py-2 text-sm text-ink hover:border-ink">
                {x.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import GiftCard from "@/components/GiftCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions, type OccasionSlug } from "@/lib/data";
import { getGifts } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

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
    openGraph: { title: o.title, description: o.intro, url: `/occasions/${o.slug}` },
  };
}

export default async function OccasionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = occasions.find((x) => x.slug === slug);
  if (!o) notFound();
  const list = (await getGifts()).filter((g) => g.occasions.includes(o.slug as OccasionSlug));

  return (
    <>
      <section style={{ backgroundColor: o.tint }}>
        <div className="container-x grid items-center gap-10 py-12 md:grid-cols-[1.3fr_1fr] md:py-16">
          <div>
            <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }, { name: o.name, href: `/occasions/${o.slug}` }]} />
            <h1 className="display mt-8 text-5xl sm:text-6xl">{o.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{o.intro}</p>
            <Link href={`/customise?theme=${o.slug.replace("-", "_")}`} className="btn btn-primary mt-8 mr-3">
              Design a {o.name} gift
            </Link>
            <a
              href={whatsappLink(`Hello! I'm looking for a ${o.name.toLowerCase()} gift.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-8"
            >
              Get a personal recommendation
            </a>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden arch shadow-xl shadow-plum/10">
            <Photo id={o.image} alt={`${o.name} gift`} priority sizes="(min-width: 768px) 30vw, 90vw" />
          </div>
        </div>
      </section>
      <section className="container-x py-16">
        <h2 className="display text-3xl">{list.length} {o.name.toLowerCase()} gift ideas</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((g) => (
            <GiftCard key={g.slug} gift={g} />
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted">Other occasions:</span>
          {occasions
            .filter((x) => x.slug !== o.slug)
            .map((x) => (
              <Link key={x.slug} href={`/occasions/${x.slug}`} className="rounded-full border border-plum/15 px-4 py-2 text-sm text-plum hover:border-plum">
                {x.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}

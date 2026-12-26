import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import PageHead from "@/components/PageHead";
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
      <PageHead crumbs={[{ name: "Occasions", href: "/occasions" }, { name: o.name, href: `/occasions/${o.slug}` }]} title={o.title} text={o.intro} gift={o.image.slice(6, -5)}>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/customise" className="btn btn-primary">Design your own</Link>
          <a href={whatsappLink(`Assalam o Alaikum! I'm looking for a ${o.name.toLowerCase()} gift.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Ask us on WhatsApp</a>
        </div>
      </PageHead>
      <section className="container-x pt-12">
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

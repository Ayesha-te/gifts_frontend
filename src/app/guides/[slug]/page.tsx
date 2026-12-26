import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/lib/content";
import { absoluteUrl, ogImages } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { images: ogImages, type: "article", title: g.title, description: g.description, url: `/guides/${g.slug}` } };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  return (
    <article className="container-x py-10 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: g.published,
          image: absoluteUrl(g.image),
          mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
          author: { "@id": absoluteUrl("/#store") },
          publisher: { "@id": absoluteUrl("/#store") },
        }}
      />
      <Breadcrumbs items={[{ name: "Gift ideas", href: "/guides" }, { name: g.title, href: `/guides/${g.slug}` }]} />
      <header className="mt-6 grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[1.5fr_1fr]" style={{ backgroundColor: g.tile }}>
        <div>
          <h1 className="display text-4xl sm:text-5xl">{g.title}</h1>
          <p className="mt-4 max-w-xl text-lg">{g.description}</p>
        </div>
        <span className="relative block aspect-square"><Image src={g.image} alt="" fill priority sizes="(min-width: 768px) 30vw, 90vw" className="rounded-3xl object-cover" /></span>
      </header>
      <div className="mx-auto mt-12 max-w-2xl space-y-10">
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="heading text-2xl">{s.heading}</h2>
            {s.body.map((t) => <p key={t} className="mt-2 text-lg leading-relaxed text-muted">{t}</p>)}
            {s.links && (
              <p className="mt-4 flex flex-wrap gap-2">
                {s.links.map((l) => <Link key={l.href} href={l.href} className="rounded-full bg-mist px-4 py-2 text-sm font-semibold hover:bg-mint">{l.label}</Link>)}
              </p>
            )}
          </section>
        ))}
        <Link href="/customise" className="btn btn-primary">Design your gift</Link>
      </div>
    </article>
  );
}

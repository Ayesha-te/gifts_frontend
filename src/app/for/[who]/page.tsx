import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import { forPerson, people } from "@/lib/shop";
import { ogImages } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => people.map((p) => ({ who: p.slug }));

type Props = { params: Promise<{ who: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { who } = await params;
  const p = people.find((x) => x.slug === who);
  if (!p) return {};
  return { title: p.title, description: `${p.text} Personalised mugs, shirts, totes and more, delivered across Pakistan.`, alternates: { canonical: `/for/${p.slug}` }, openGraph: { images: ogImages, title: p.title, url: `/for/${p.slug}` } };
}

export default async function PersonPage({ params }: Props) {
  const { who } = await params;
  const p = people.find((x) => x.slug === who);
  if (!p) notFound();
  return (
    <>
      <PageHead crumbs={[{ name: "All gifts", href: "/gifts" }, { name: p.name, href: `/for/${p.slug}` }]} title={p.heading} text={p.text} gift={p.image.slice(6, -5)} />
      <div className="container-x pt-8">
        <nav aria-label="Who it's for" className="-mx-5 flex gap-7 overflow-x-auto border-b border-ink/10 px-5 sm:mx-0 sm:px-0 lg:hidden">
          {people.map((x) => <Link key={x.slug} href={`/for/${x.slug}`} aria-current={x.slug === p.slug ? "page" : undefined} className="tab-link">{x.name}</Link>)}
        </nav>
        <div className={`mt-7 ${shopGrid}`}>{forPerson(p.slug).map((g, i) => <ShopCard key={g.slug} gift={g} priority={i < 4} />)}</div>
      </div>
    </>
  );
}

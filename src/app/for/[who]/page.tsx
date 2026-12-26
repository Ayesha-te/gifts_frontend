import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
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
    <div className="container-x py-8 md:py-12">
      <Breadcrumbs items={[{ name: "All gifts", href: "/gifts" }, { name: p.name, href: `/for/${p.slug}` }]} />
      <h1 className="display mt-5 text-4xl sm:text-5xl">{p.heading}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">{p.text}</p>
      <nav aria-label="Who it's for" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {people.map((x) => <Link key={x.slug} href={`/for/${x.slug}`} aria-current={x.slug === p.slug ? "page" : undefined} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap ${x.slug === p.slug ? "bg-ink text-white" : "bg-mist hover:bg-mint"}`}>{x.name}</Link>)}
      </nav>
      <div className={`mt-7 ${shopGrid}`}>{forPerson(p.slug).map((g, i) => <ShopCard key={g.slug} gift={g} priority={i < 4} />)}</div>
    </div>
  );
}

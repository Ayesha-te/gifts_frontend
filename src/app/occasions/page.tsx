import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gifts by Occasion | Birthday, Anniversary, Eid & New Baby Gifts UAE",
  description:
    "Find the perfect gift for birthdays, anniversaries, Eid and Ramadan, new babies, graduations and thank yous, delivered across Dubai, Sharjah and the UAE.",
  alternates: { canonical: "/occasions" },
};

export default function OccasionsPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }]} />
      <header className="mt-8 max-w-2xl">
        <p className="eyebrow">Shop by occasion</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">What are we celebrating?</h1>
      </header>
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {occasions.map((o) => (
          <Link key={o.slug} href={`/occasions/${o.slug}`} className="group card-lift grid overflow-hidden rounded-[2rem] bg-white/70 sm:grid-cols-2">
            <div className="relative aspect-square"><Photo id={o.image} alt={`${o.name} gifts`} sizes="(min-width: 768px) 25vw, 50vw" className="transition duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-8">
              <h2 className="font-serif text-3xl text-plum">{o.name}</h2>
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">{o.intro}</p>
              <span className="mt-5 text-sm text-plum transition group-hover:translate-x-1">Shop {o.name.toLowerCase()} gifts →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

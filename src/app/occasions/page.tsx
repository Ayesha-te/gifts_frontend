import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gifts by Occasion | New Year, Birthday, Wedding & Eid",
  description:
    "Personalised gifts for birthdays, weddings, Eid and New Year, delivered across Pakistan.",
  alternates: { canonical: "/occasions" },
};

export default function OccasionsPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }]} />
      <header className="mt-8 max-w-2xl">
        <h1 className="display text-4xl sm:text-5xl">What’s the occasion?</h1>
      </header>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {occasions.map((o) => (
          <Link key={o.slug} href={`/occasions/${o.slug}`} className={`group grid grid-cols-[1.4fr_1fr] items-center gap-4 rounded-3xl p-6 sm:p-8`} style={{ backgroundColor: o.tint }}>
            <div>
              <h2 className="heading text-2xl sm:text-3xl">{o.name}</h2>
              <p className="mt-2 max-w-md">{o.intro}</p>
            </div>
            <span className="relative block aspect-square overflow-hidden rounded-2xl"><Image src={o.image} alt={`${o.name} gift`} fill sizes="(min-width: 768px) 20vw, 40vw" className="rounded-2xl object-cover transition duration-300 group-hover:scale-105" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gifts by Occasion | New Year, Birthday, Wedding & Eid",
  description:
    "Personalised gifts for New Year, birthdays, weddings, Eid and family, delivered across Pakistan.",
  alternates: { canonical: "/occasions" },
};

export default function OccasionsPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }]} />
      <header className="mt-8 max-w-2xl">
        <h1 className="display text-4xl sm:text-5xl">What are we celebrating?</h1>
      </header>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {occasions.map((o, i) => (
          <Link key={o.slug} href={`/occasions/${o.slug}`} className={`group grid grid-cols-[1.4fr_1fr] items-center gap-4 rounded-3xl p-6 sm:p-8 ${i === 0 ? "md:col-span-2" : ""}`} style={{ backgroundColor: o.tint }}>
            <div>
              <h2 className="heading text-2xl sm:text-3xl">{o.name}</h2>
              <p className="mt-2 max-w-md">{o.intro}</p>
            </div>
            <span className="relative block h-40 sm:h-52"><Image src={o.image} alt={`${o.name} gift`} fill sizes="(min-width: 768px) 20vw, 40vw" className="object-contain transition duration-300 group-hover:scale-105" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

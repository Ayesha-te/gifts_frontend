import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gift Ideas & Design Tips",
  description: "Personalised gift ideas for birthdays and weddings in Pakistan, and simple tips for designing a gift that prints well.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumbs items={[{ name: "Gift ideas", href: "/guides" }]} />
      <h1 className="display mt-6 text-4xl sm:text-5xl">Gift ideas and design tips</h1>
      <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group">
            <span className="relative block aspect-square overflow-hidden rounded-3xl" style={{ backgroundColor: g.tile }}>
              <Image src={g.image} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="rounded-3xl object-cover transition duration-300 group-hover:scale-105" />
            </span>
            <h2 className="heading mt-4 text-2xl group-hover:text-rani">{g.title}</h2>
            <p className="mt-1 text-muted">{g.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

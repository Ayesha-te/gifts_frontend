import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Our Story | Personalised Gifts Made in Pakistan",
  description:
    "NaamCraft makes personalised gifts with your name and design, printed to order and delivered across Pakistan.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Printed for one person", "We don’t keep a shelf of finished gifts. Yours is made after you approve it."],
  ["You see it first", "Check the spelling, colour and design before we print anything."],
  ["Bring your own idea", "Upload a photo, a logo or a joke only your family understands."],
];

export default function AboutPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Our Story", href: "/about" }]} />
      <div className="mt-10 grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h1 className="display text-4xl sm:text-5xl">
            Naam ka asar
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>Anyone can buy a mug. A mug that says “Pehle Chai” with your brother’s name under it is a different thing. He will not let anyone else touch it.</p>
            <p>That is what NaamCraft does. We design prints that feel like home, from truck art and chai to Eid and shaadi season, then add the name you choose in English or Urdu.</p>
            <p>You see the design before we print it, and we send it anywhere in Pakistan.</p>
          </div>
          <Link href="/gifts" className="btn btn-primary mt-10">See all gifts</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/shop/scene-on-hai-tshirt.webp" alt="Custom T-shirt" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/shop/pehle-chai-mug.webp" alt="Custom mug" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/shop/bhai-number-1-cap.webp" alt="Custom cap" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/shop/truck-art-name-plate.webp" alt="Name plate" sizes="25vw" /></div>
        </div>
      </div>
      <section className="mt-28 grid gap-6 md:grid-cols-3">
        {values.map(([t, d]) => (
          <div key={t} className="rounded-[1.75rem] border border-ink/10 bg-white/60 p-8">
            <h2 className="heading text-2xl text-ink">{t}</h2>
            <p className="mt-3 leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

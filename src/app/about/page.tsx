import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { gifts, imagery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Story | A Dubai Gift Boutique Made With Love",
  description:
    "Hadiya is a small Dubai gift boutique founded by a woman who loves giving. Discover how every gift is chosen, wrapped by hand and delivered across the UAE.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Chosen with care", "We test every flower, sweet and keepsake ourselves. If we wouldn’t give it to our own family, it isn’t in the shop."],
  ["Wrapped by hand", "Linen, silk ribbon and a wax seal, finished at our studio in Dubai. Each card is handwritten, never printed."],
  ["Local & thoughtful", "We work with UAE florists, bakers and makers, and keep packaging reusable and plastic-light."],
];

export default function AboutPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Our Story", href: "/about" }]} />
      <div className="mt-10 grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h1 className="display mt-4 text-5xl sm:text-6xl">
            The joy is in the <em className="text-rosewood">giving.</em>
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Hadiya, <span lang="ar" className="font-arabic text-gold">هدية</span>, means “gift”. It started with one
              woman in Dubai who was always the friend with the perfect present: the birthday box that arrived at
              exactly the right moment, the Eid hamper the whole family talked about.
            </p>
            <p>
              Friends began asking her to send gifts on their behalf, then friends of friends, across Dubai, Sharjah
              and Abu Dhabi. Hadiya grew from that kitchen table into a small boutique, but the promise stayed the
              same: every gift is treated as if it were going to someone we love.
            </p>
          </div>
          <Link href="/gifts" className="btn btn-primary mt-10">Explore the collection</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden arch"><Photo id={imagery.story} alt="Wrapping gifts at the Hadiya studio" sizes="25vw" priority /></div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden arch"><Photo id={gifts[0].image} alt="Rose bouquet" sizes="25vw" /></div>
          <div className="relative -mt-12 aspect-[3/4] overflow-hidden rounded-[2rem]"><Photo id={gifts[6].image} alt="Scented candles" sizes="25vw" /></div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]"><Photo id={imagery.heroAlt} alt="Woman holding a gift" sizes="25vw" /></div>
        </div>
      </div>
      <section className="mt-28 grid gap-6 md:grid-cols-3">
        {values.map(([t, d]) => (
          <div key={t} className="rounded-[1.75rem] border border-plum/10 bg-white/60 p-8">
            <span className="text-2xl text-gold">✦</span>
            <h2 className="mt-4 font-serif text-2xl text-plum">{t}</h2>
            <p className="mt-3 leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

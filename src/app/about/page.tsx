import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Our Story | A Dubai Gift Boutique Made With Love",
  description:
    "A small Dubai gift boutique founded by a woman who loves giving. Personalised gifts made in Dubai and delivered across the UAE.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Made for you", "Every item is printed with the name, font and design you choose."],
  ["Preview first", "See your design on the product before you order."],
  ["Your artwork", "Upload your own print and leave us a note with what you would like."],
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
              It started with one
              woman in Dubai who was always the friend with the perfect present: the birthday box that arrived at
              exactly the right moment, the Eid present the whole family talked about.
            </p>
            <p>
              Friends began asking her to send gifts on their behalf, then friends of friends, across Dubai, Sharjah
              and Abu Dhabi. It grew from that kitchen table into a small boutique, but the promise stayed the
              same: every gift is treated as if it were going to someone we love.
            </p>
          </div>
          <Link href="/customise" className="btn btn-primary mt-10">Design your gift</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/products/tshirts_v_neck-1.jpg" alt="Custom T-shirt" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/products/mugs-1.jpg" alt="Custom mug" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/products/caps-1.jpg" alt="Custom cap" sizes="25vw" /></div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo id="/products/name_plates-1.jpg" alt="Name plate" sizes="25vw" /></div>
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

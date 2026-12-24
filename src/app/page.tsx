import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import GiftCard from "@/components/GiftCard";
import NameHero from "@/components/NameHero";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { categories, cities, occasions } from "@/lib/data";
import { getGifts } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  ["Design it", "Pick a product, add a name, choose a ready design or upload your own print. The preview updates as you go."],
  ["Confirm on WhatsApp", "We check the spelling, size, price and delivery with you. Nothing is printed until you say yes."],
  ["Get it delivered", "We print your gift and send it by courier. Most cities take 3 to 7 working days."],
];

export default async function Home() {
  const products = (await getGifts()).slice(0, 12);
  return (
    <>
      <NameHero />

      <section className="container-x pt-20">
        <h2 className="display text-4xl sm:text-5xl">What will you put a name on?</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.slug} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
              <Link href={`/category/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-6" style={{ backgroundColor: c.tile }}>
                <h3 className={`heading ${i === 0 ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{c.name}</h3>
                <p className="text-sm">{c.blurb}</p>
                <span className={`relative mt-4 block flex-1 ${i === 0 ? "min-h-64 lg:min-h-80" : "min-h-36 sm:min-h-44"}`}>
                  <Image src={c.image} alt={`Personalised ${c.name.toLowerCase()}`} fill sizes={i === 0 ? "(min-width: 1024px) 45vw, 90vw" : "(min-width: 1024px) 22vw, 45vw"} className="object-contain transition duration-300 group-hover:scale-105" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-4xl sm:text-5xl">All made to order</h2>
          <Link href="/gifts" className="font-semibold text-rani underline-offset-4 hover:underline">See every product</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-5">
          {products.map((g) => <GiftCard key={g.slug} gift={g} />)}
        </div>
      </section>

      <section className="mt-24 bg-ink py-20 text-white">
        <div className="container-x">
          <h2 className="display text-4xl !text-white sm:text-5xl">You approve it before we print it</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="display text-6xl !text-marigold" aria-hidden="true">{i + 1}</span>
                <h3 className="heading mt-3 text-2xl">{t}</h3>
                <p className="mt-2 max-w-sm text-white/80">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/customise" className="btn btn-primary mt-12">Start designing</Link>
        </div>
      </section>

      <section className="container-x pt-24">
        <h2 className="display text-4xl sm:text-5xl">Who are we celebrating?</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {occasions.map((o, i) => (
            <li key={o.slug} className={i === 0 ? "col-span-2 lg:col-span-1" : ""}>
              <Link href={`/occasions/${o.slug}`} className="group flex h-full flex-col rounded-3xl p-5" style={{ backgroundColor: o.tint }}>
                <span className="relative block h-40 sm:h-44">
                  <Image src={o.image} alt={`${o.name} gift`} fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-contain transition duration-300 group-hover:scale-105" />
                </span>
                <h3 className="heading mt-5 text-xl">{o.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x grid gap-10 pt-24 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="display text-4xl sm:text-5xl">Delivered across Pakistan</h2>
          <p className="mt-4 max-w-md text-lg text-muted">Sending to family in another city? We post it straight to them. Times are working days after you approve the design.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/delivery/${c.slug}`} className="flex h-full flex-wrap items-baseline justify-between gap-x-3 rounded-2xl bg-mist px-5 py-4 transition hover:bg-mint">
                <span className="heading text-lg">{c.name}</span>
                <span className="text-sm text-muted">{c.days} days</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x grid gap-10 pt-24 lg:grid-cols-[1fr_1.3fr]">
        <h2 className="display text-4xl sm:text-5xl">Before you order</h2>
        <Faq />
      </section>

      <section className="container-x pt-24">
        <div className="rounded-[2rem] bg-pink px-6 py-14 sm:px-14 sm:py-16">
          <h2 className="display max-w-2xl text-4xl sm:text-5xl">Not sure what to get? Tell us about them.</h2>
          <p className="mt-4 max-w-lg text-lg">Send us the name, the occasion and your budget. We’ll suggest a product and a design.</p>
          <a href={whatsappLink("Hello! Can you help me choose a gift? It's for…")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
            <WhatsAppIcon /> WhatsApp {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}

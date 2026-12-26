import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import NameHero from "@/components/NameHero";
import ShopCard, { shopGrid } from "@/components/ShopCard";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { categories, cities, faqs, occasions } from "@/lib/data";
import { forOccasion, people, readyGifts } from "@/lib/shop";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pick = (slugs: string[]) => slugs.map((s) => readyGifts.find((g) => g.slug === s)!);
const desi = pick(["pehle-chai-mug", "scene-on-hai-tshirt", "truck-art-dil-tote", "pappu-yaar-hoodie", "truck-art-name-plate", "best-abbu-mug", "bhai-number-1-cap", "ladli-diary"]);
const wedding = forOccasion("love-wedding").filter((g) => g.product !== "name_plates").slice(0, 4);

const steps = [
  ["Pick a gift", "Choose a ready design, or start from scratch and upload your own."],
  ["Add their name", "Type it in English or Urdu and see it on the gift."],
  ["Order on WhatsApp", "We confirm the price, delivery and final design. Then we print."],
];

function Tiles({ items, base }: { items: { slug: string; name: string; image: string }[]; base: string }) {
  return items.map((p) => (
    <li key={p.slug}>
      <Link href={`${base}/${p.slug}`} className="group block text-center">
        <span className="relative block aspect-square overflow-hidden rounded-2xl">
          <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover transition duration-300 group-hover:scale-105" />
        </span>
        <span className="heading mt-2.5 block text-lg leading-tight group-hover:text-rani">{p.name}</span>
      </Link>
    </li>
  ));
}

export default function Home() {
  const h2 = "display text-3xl sm:text-4xl";
  const more = "font-semibold text-rani underline-offset-4 hover:underline";
  return (
    <>
      <NameHero />

      <section className="container-x pt-14">
        <h2 className={h2}>Who is the gift for?</h2>
        <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6"><Tiles items={people} base="/for" /></ul>
      </section>

      <section className="container-x pt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className={h2}>Desi designs</h2>
          <Link href="/gifts" className={more}>See all {readyGifts.length} gifts</Link>
        </div>
        <div className={`mt-6 ${shopGrid}`}>{desi.map((g) => <ShopCard key={g.slug} gift={g} />)}</div>
      </section>

      <section className="container-x pt-20">
        <h2 className={h2}>What’s the occasion?</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"><Tiles items={occasions} base="/occasions" /></ul>
      </section>

      <section className="mt-20 bg-ink py-14 text-white">
        <div className="container-x">
          <h2 className="display text-3xl !text-white sm:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-marigold pt-1 text-2xl" aria-hidden="true">{i + 1}</span>
                <div><h3 className="heading text-xl">{t}</h3><p className="mt-1 text-white/80">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x pt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className={h2}>Shaadi season sorted</h2>
          <Link href="/occasions/love-wedding" className={more}>All wedding gifts</Link>
        </div>
        <div className={`mt-6 ${shopGrid}`}>{wedding.map((g) => <ShopCard key={g.slug} gift={g} />)}</div>
      </section>

      <section className="container-x pt-20">
        <h2 className={h2}>Shop by product</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"><Tiles items={categories} base="/category" /></ul>
      </section>

      <section className="container-x grid gap-8 pt-20 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className={h2}>Good questions</h2>
          <p className="mt-3 max-w-sm text-muted">
            We deliver to {cities.slice(0, 5).map((c) => <span key={c.slug}><Link href={`/delivery/${c.slug}`} className="text-ink underline underline-offset-4">{c.name}</Link>, </span>)}
            and <Link href="/delivery" className="text-ink underline underline-offset-4">cities all over Pakistan</Link>.
          </p>
        </div>
        <Faq items={faqs.slice(0, 5)} />
      </section>

      <section className="container-x pt-20">
        <div className="grid items-center gap-6 rounded-3xl bg-pink px-6 py-10 sm:px-12 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className={h2}>Samajh nahi aa raha?</h2>
            <p className="mt-2 max-w-lg text-lg">Tell us who it’s for and your budget. We’ll suggest a gift on WhatsApp.</p>
          </div>
          <a href={whatsappLink("Assalam o Alaikum! Please help me choose a gift. It's for: ")} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><WhatsAppIcon /> {site.phoneDisplay}</a>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import GiftCard from "@/components/GiftCard";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { categories, cities, imagery, occasions } from "@/lib/data";
import { getGifts } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

const perks = [
  ["Same-day delivery", "Dubai, Sharjah, Ajman & Abu Dhabi"],
  ["Your design", "Upload your own print"],
  ["Live preview", "See it before you order"],
  ["Pay your way", "Card, Apple Pay or cash"],
];

export default async function Home() {
  const bestsellers = (await getGifts()).slice(0, 8);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream/60">
        <div className="container-x grid items-center gap-12 py-12 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div className="relative z-10 max-w-xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-gold" /> The gift house of Dubai
            </p>
            <h1 className="display mt-7 text-[3.2rem] sm:text-7xl xl:text-[5.4rem]">
              Make their day <em className="font-normal text-rosewood">unforgettable</em>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
              T-shirts, mugs, caps, keychains, name plates and coasters, personalised with your name, font and design.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/customise" className="btn btn-primary">Design your gift</Link>
              <Link href="/occasions/christmas" className="btn btn-ghost">Christmas gifts</Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden arch shadow-2xl shadow-plum/20">
              <Photo id="/products/tshirts_v_neck-1.jpg" alt="Personalised Christmas T-shirt" priority sizes="(min-width: 1024px) 45vw, 85vw" />
            </div>
            <div className="absolute bottom-[8%] left-0 aspect-[3/4] w-[40%] overflow-hidden arch border-[6px] border-ivory shadow-xl">
              <Photo id="/products/mugs-1.jpg" alt="Personalised mug" sizes="(min-width: 1024px) 20vw, 40vw" />
            </div>
            <div className="absolute top-[12%] left-[4%] hidden rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur sm:block">
              <p className="text-[0.62rem] tracking-[0.22em] text-gold uppercase">Order by 4 pm</p>
              <p className="mt-0.5 font-serif text-xl text-plum">Delivered today</p>
            </div>
            <svg viewBox="0 0 100 100" className="absolute -top-4 right-[6%] h-24 w-24 animate-[spin_30s_linear_infinite] text-gold" aria-hidden="true">
              <defs>
                <path id="c" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
              </defs>
              <text fontSize="9.5" letterSpacing="3.2" fill="currentColor">
                <textPath href="#c">MADE FOR YOU · WITH LOVE · DUBAI ·</textPath>
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="border-y border-plum/10 bg-ivory">
        <ul className="container-x grid grid-cols-2 divide-plum/10 py-6 lg:grid-cols-4 lg:divide-x">
          {perks.map(([t, d]) => (
            <li key={t} className="flex flex-col items-center px-4 py-3 text-center">
              <span className="text-gold">✦</span>
              <p className="mt-2 font-serif text-lg text-plum">{t}</p>
              <p className="text-xs text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-24">
        <div className="text-center">
          <p className="eyebrow">Shop by category</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Find the perfect gift</h2>
        </div>
        <ul className="mt-14 grid grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/gifts?category=${c.slug}`} className="group flex flex-col items-center text-center">
                <span className="relative aspect-square w-full overflow-hidden rounded-full ring-1 ring-plum/10 ring-offset-4 ring-offset-ivory transition duration-500 group-hover:ring-gold">
                  <Photo id={c.image} alt={c.name} sizes="(min-width: 1024px) 14vw, 30vw" className="transition duration-700 group-hover:scale-110" />
                </span>
                <span className="mt-5 font-serif text-xl text-plum">{c.name}</span>
                <span className="mt-1 hidden text-xs text-muted sm:block">{c.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* BESTSELLERS */}
      <section className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-plum/10 pb-8">
          <div>
            <p className="eyebrow">Made to order</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">Our products</h2>
          </div>
          <Link href="/gifts" className="group flex items-center gap-2 text-sm tracking-[0.14em] text-plum uppercase">
            View all <span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {bestsellers.map((g, i) => (
            <GiftCard key={g.slug} gift={g} priority={i < 4} />
          ))}
        </div>
      </section>

      {/* OCCASIONS */}
      <section className="bg-cream/60 py-24">
        <div className="container-x">
          <div className="text-center">
            <p className="eyebrow">Shop by occasion</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Every moment, <em className="text-rosewood">beautifully</em> marked
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-6">
            {occasions.map((o) => (
              <Link key={o.slug} href={`/occasions/${o.slug}`} className="group text-center">
                <span className="relative block aspect-[3/4] overflow-hidden arch">
                  <Photo id={o.image} alt={`${o.name} gifts`} sizes="(min-width: 1024px) 15vw, 45vw" className="transition duration-[1.2s] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-plum/40 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                </span>
                <span className="mt-4 block font-serif text-xl text-plum">{o.name}</span>
                <span className="text-[0.65rem] tracking-[0.2em] text-gold uppercase">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="bg-plum py-24 text-ivory">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-end">
            <div>
              <p className="eyebrow !text-gold-light">Gift delivery UAE</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                From Dubai Marina to <em className="text-gold-light">Fujairah</em>
              </h2>
            </div>
            <p className="max-w-xl leading-relaxed text-ivory/65 lg:justify-self-end">
              Our own couriers deliver across Dubai and Sharjah every day, with same-day service in Ajman and Abu Dhabi
              and next-day delivery to every other Emirate.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-ivory/10 md:grid-cols-4">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/delivery/${c.slug}`} className="group flex h-full flex-col bg-plum p-6 transition hover:bg-[#45293f] sm:p-8">
                  <span lang="ar" className="font-arabic text-lg text-gold-light">{c.arabic}</span>
                  <span className="mt-1 font-serif text-2xl">{c.name}</span>
                  <span className="mt-3 text-xs text-ivory/55">{c.sameDay ? `Same day · by ${c.cutoff}` : "Next-day delivery"}</span>
                  <span className="mt-5 text-xs tracking-[0.2em] text-gold-light uppercase opacity-0 transition group-hover:opacity-100">View →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x">
        <div className="text-center">
          <p className="eyebrow">Questions</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Good to know</h2>
        </div>
        <div className="mt-12">
          <Faq />
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-24">
        <div className="relative overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0 bg-plum" />
          <div className="relative px-8 py-20 text-center text-ivory sm:px-16">
            <p className="eyebrow !text-gold-light">Not sure what to choose?</p>
            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              Tell us about them. We’ll help you design something they’ll never forget.
            </h2>
            <a
              href={whatsappLink("Hello! Can you help me choose a gift? It's for…")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-10 bg-ivory text-plum hover:bg-white"
            >
              <WhatsAppIcon /> Chat with a gift stylist
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

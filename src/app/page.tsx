import Link from "next/link";
import GiftArt from "@/components/GiftArt";
import GiftCard from "@/components/GiftCard";
import SectionHeading from "@/components/SectionHeading";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { cities, gifts, occasions, palettes } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export default function Home() {
  const bestsellers = gifts.slice(0, 8);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-blush/70 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-cream blur-3xl" />
        <div className="container-x relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow">Dubai · Sharjah · Abu Dhabi · All Emirates</p>
            <h1 className="display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              Gifts that feel
              <br />
              <em className="font-normal text-rosewood">like a hug,</em>
              <br />
              delivered today.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
              Birthday bloom boxes, celebration cakes, luxury hampers and personalised keepsakes, hand-wrapped in
              Dubai and delivered across the UAE with a note written in your words.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/gifts" className="btn btn-primary">
                Shop all gifts
              </Link>
              <Link href="/occasions/birthday" className="btn btn-ghost">
                Birthday gifts
              </Link>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-plum/10 pt-8">
              {[
                ["4 pm", "Same-day cut-off"],
                ["7", "Emirates covered"],
                ["Free", "Handwritten card"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="sr-only">{v}</dt>
                  <dd className="font-serif text-3xl text-plum">{k}</dd>
                  <dd className="mt-1 text-xs tracking-wide text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="animate-float overflow-hidden rounded-[2.5rem] shadow-2xl shadow-plum/15">
              <GiftArt kind="bouquet" palette={palettes.blush} title="Blush birthday bloom box" className="w-full" />
            </div>
            <div className="absolute -bottom-8 -left-6 w-40 overflow-hidden rounded-3xl border-4 border-ivory shadow-xl sm:w-48">
              <GiftArt kind="cake" palette={palettes.sage} title="Pistachio rose cake" className="w-full" />
            </div>
            <div className="absolute -top-6 -right-4 w-32 overflow-hidden rounded-3xl border-4 border-ivory shadow-xl sm:w-40">
              <GiftArt kind="jewel" palette={palettes.ivory} title="Personalised name necklace" className="w-full" />
            </div>
            <div className="absolute right-6 -bottom-5 rounded-2xl bg-white px-5 py-3 shadow-lg">
              <p className="text-[0.65rem] tracking-[0.2em] text-muted uppercase">Wrapped by hand</p>
              <p className="font-serif text-lg text-plum">with love, in Dubai</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-plum/10 bg-cream/60 py-4">
        <div className="animate-marquee flex w-max gap-12 font-serif text-xl text-plum/70 italic">
          {[...Array(2)].flatMap((_, k) =>
            ["Birthday surprises", "Anniversary roses", "Eid hampers", "New baby boxes", "Thank you treats", "Graduation keepsakes", "Same-day Dubai delivery", "Sharjah delivery"].map(
              (t) => (
                <span key={`${k}-${t}`} className="flex items-center gap-12" aria-hidden={k === 1}>
                  {t} <span className="text-gold not-italic">✦</span>
                </span>
              ),
            ),
          )}
        </div>
      </div>

      {/* OCCASIONS */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="Shop by occasion"
          title={<>Every moment deserves <em className="text-rosewood">a little magic</em></>}
          intro="Tell us who it’s for and why you’re celebrating. We’ll take care of the rest, from the flowers to the final bow."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {occasions.map((o) => (
            <Link
              key={o.slug}
              href={`/occasions/${o.slug}`}
              className="group card-lift relative overflow-hidden rounded-[1.75rem]"
            >
              <GiftArt kind={o.art} palette={o.palette} title={`${o.name} gifts`} className="aspect-[5/4] w-full transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/75 via-plum/20 to-transparent p-5 pt-16 sm:p-7">
                <h3 className="font-serif text-2xl text-white sm:text-3xl">{o.name}</h3>
                <p className="mt-1 text-xs tracking-[0.2em] text-white/80 uppercase">Explore gifts →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="bg-cream/50 py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading align="left" eyebrow="Most loved" title="Bestselling gifts in Dubai" />
            <Link href="/gifts" className="btn btn-ghost">
              View all gifts
            </Link>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((g, i) => (
              <GiftCard key={g.slug} gift={g} priority={i < 4} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Effortless gifting" title="Three steps to a happy face" />
        <ol className="mt-16 grid gap-10 md:grid-cols-3">
          {[
            ["Choose", "Pick a gift, or message us and we’ll suggest something perfect for her, him or the little ones."],
            ["Personalise", "Add a name, initials or a heartfelt note. Every card is handwritten by our team in Dubai."],
            ["We deliver", "Same-day in Dubai, Sharjah, Ajman and Abu Dhabi, next-day everywhere else. Surprises welcome."],
          ].map(([t, d], i) => (
            <li key={t} className="relative rounded-[1.75rem] border border-plum/10 bg-white/60 p-8 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/50 font-serif text-2xl text-gold">
                {i + 1}
              </span>
              <h3 className="mt-6 font-serif text-2xl text-plum">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* STORY */}
      <section className="relative overflow-hidden bg-plum py-24 text-ivory">
        <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-rosewood/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2.5rem]">
            <GiftArt kind="hamper" palette={palettes.sand} title="Golden celebration hamper" className="w-full" />
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Our story</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Started at a kitchen table in Dubai, by a woman who simply loves <em className="text-gold-light">giving.</em>
            </h2>
            <p className="mt-6 leading-relaxed text-ivory/70">
              Hadiya means “gift” in Arabic. It began with wrapping birthday surprises for friends and family across
              Dubai and Sharjah, and grew into a little boutique that treats every order as if it were for someone we
              love. No warehouses, no shortcuts: just beautiful things, chosen with care.
            </p>
            <p lang="ar" className="mt-6 font-arabic text-3xl text-gold-light">
              تهادوا تحابوا
            </p>
            <p className="mt-1 text-sm text-ivory/50">“Give gifts and you will love one another.”</p>
            <Link href="/about" className="btn mt-10 border border-ivory/30 text-ivory hover:bg-ivory hover:text-plum">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="Gift delivery across the UAE"
          title={<>From Dubai Marina <em className="text-rosewood">to</em> Fujairah</>}
          intro="Choose your city to see delivery times, areas we cover and the most-loved local gifts."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/delivery/${c.slug}`}
              className="group card-lift rounded-[1.5rem] border border-plum/10 bg-white/70 p-6"
            >
              <p lang="ar" className="font-arabic text-lg text-gold">{c.arabic}</p>
              <h3 className="mt-1 font-serif text-2xl text-plum">{c.name}</h3>
              <p className="mt-3 text-xs tracking-wide text-muted">
                {c.sameDay ? `Same day · order by ${c.cutoff}` : "Next-day delivery"}
              </p>
              <span className="mt-4 inline-block text-xs text-plum transition group-hover:translate-x-1">See details →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream/50 py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Questions" title="Good to know" />
          <div className="mt-12">
            <Faq />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-blush px-8 py-16 text-center sm:px-16">
          <div className="grain absolute inset-0" />
          <div className="relative">
            <p className="eyebrow">Not sure what to choose?</p>
            <h2 className="display mx-auto mt-5 max-w-2xl text-4xl sm:text-5xl">
              Message us, and we’ll curate a gift just for them.
            </h2>
            <a
              href={whatsappLink("Hello Hadiya! Can you help me choose a gift? It's for…")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-10"
            >
              <WhatsAppIcon /> Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

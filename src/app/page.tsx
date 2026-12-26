import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import NameHero from "@/components/NameHero";
import PersonTabs from "@/components/PersonTabs";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { cities, faqs, occasions } from "@/lib/data";
import { shopCut } from "@/lib/shop";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const products = [
  ["mugs", "Mugs"], ["tshirts_v_neck", "T-shirts"], ["hoodies", "Hoodies"], ["tote_bags", "Tote bags"], ["keychains", "Keychains"],
  ["name_plates", "Name plates"], ["diaries", "Diaries"], ["caps", "Caps"], ["tea_coasters", "Coasters"], ["tshirts_polo", "Polos"],
];

const wall = [
  ["scene_on", "Scene On Hai"], ["truck_heart", "Truck heart"], ["pehle_chai", "Pehle Chai"], ["best_abbu", "Best Abbu"], ["pappu_yaar", "Pappu Yaar"], ["nikah_mubarak", "Nikah Mubarak"],
  ["biryani", "Biryani Love"], ["ladli", "Ghar ki Ladli"], ["howzat", "Howzat"], ["chai_gupshup", "Chai & Gupshup"], ["eid_mubarak", "Eid Mubarak"], ["future_doctor", "Future Doctor"],
];

const occasionGift: Record<string, string> = { "new-year": "naya-saal-diary", birthday: "happy-birthday-name-mug", "love-wedding": "nikah-mubarak-coaster", "eid-ramadan": "eid-mubarak-mug" };

const steps = [
  ["Pick a gift", "Choose a ready design, or upload your own."],
  ["Add their name", "Type it in English or Urdu and see it on the gift."],
  ["Order on WhatsApp", "We confirm the price, delivery and final design. Then we print."],
];

export default function Home() {
  const h2 = "display text-4xl sm:text-5xl";
  return (
    <>
      <NameHero />

      <nav aria-label="Products" className="border-b border-ink/10">
        <ul className="container-x flex gap-2 overflow-x-auto py-5 lg:justify-between">
          {products.map(([id, label]) => (
            <li key={id} className="w-24 shrink-0">
              <Link href={`/gifts/${id}`} className="group block text-center text-sm font-semibold">
                <span className="relative mx-auto block h-16 w-20"><Image src={`/cut/${id}-blank.webp`} alt="" fill sizes="5rem" className="object-contain drop-shadow-md transition group-hover:-translate-y-1" /></span>
                <span className="mt-2 block group-hover:text-cobalt">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="container-x pt-14 lg:pt-20">
        <h2 className={h2}>Who are you buying for?</h2>
        <PersonTabs />
      </section>

      <section className="mt-20 bg-ink py-14 lg:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div className="text-white">
            <h2 className={`${h2} !text-white`}>Pick a print. Put it on anything.</h2>
            <p className="mt-4 max-w-md text-lg text-white/80">Truck art, chai, cricket, shaadi jokes. Choose one, add a name, and change the colour until you like it.</p>
            <Link href="/customise" className="btn mt-7 bg-aqua !text-ink hover:bg-white">Design your own</Link>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
            {wall.map(([id, label], i) => (
              <li key={id} className={i > 8 ? "hidden sm:block" : ""}>
                <Link href={`/customise?print=${id}`} aria-label={`Design with ${label}`} className="relative block aspect-square rounded-lg bg-white transition duration-200 hover:-translate-y-1 hover:bg-aqua">
                  <Image src={`/prints/${id}.webp`} alt="" fill sizes="(min-width: 1024px) 9vw, 30vw" className="object-contain p-3" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pt-16 lg:pt-20">
        <h2 className={`${h2} text-center`}>What’s the occasion?</h2>
        <ul className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {occasions.map((o, i) => (
            <li key={o.slug}>
              <Link href={`/occasions/${o.slug}`} className="group block text-center">
                <span className="relative block aspect-[0.8]">
                  <span className={`arch absolute inset-0 ${i % 2 ? "bg-aqua" : "bg-cobalt"}`} />
                  <Image src={shopCut(occasionGift[o.slug])} alt="" fill sizes="(min-width: 1024px) 23vw, 46vw" className="translate-y-[9%] object-contain p-2 transition duration-300 group-hover:translate-y-[6%]" />
                </span>
                <span className="heading mt-3 block text-xl group-hover:text-cobalt">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pt-20">
        <h2 className="sr-only">How to order</h2>
        <ol className="grid border-y border-ink/15 md:grid-cols-3 md:divide-x md:divide-ink/15">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-4 border-ink/15 py-6 not-first:border-t md:px-7 md:py-9 md:not-first:border-t-0 md:first:pl-0">
              <span className="display text-5xl !text-cobalt" aria-hidden="true">{i + 1}</span>
              <div><h3 className="heading text-xl">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-8 pt-20 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className={h2}>Before you order</h2>
          <p className="mt-4 max-w-sm text-muted">
            We deliver to {cities.slice(0, 5).map((c) => <span key={c.slug}><Link href={`/delivery/${c.slug}`} className="text-ink underline underline-offset-4">{c.name}</Link>, </span>)}
            and <Link href="/delivery" className="text-ink underline underline-offset-4">cities all over Pakistan</Link>.
          </p>
          <p className="mt-6 max-w-sm">Samajh nahi aa raha kya lein? Tell us who it’s for and your budget.</p>
          <a href={whatsappLink("Assalam o Alaikum! Please help me choose a gift. It's for: ")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4"><WhatsAppIcon /> {site.phoneDisplay}</a>
        </div>
        <Faq items={faqs.slice(0, 5)} />
      </section>
    </>
  );
}

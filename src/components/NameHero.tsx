"use client";

import Link from "next/link";
import { useState } from "react";
import Mockup from "./Mockup";

const items = [
  { product: "tshirts_v_neck", blank: "tshirts_v_neck-black", print: "truck_flowers-dark", place: "left-[23%] top-0 w-[56%]" },
  { product: "mugs", blank: "mugs-blank", print: "pehle_chai", place: "bottom-0 left-0 z-10 w-[46%] -rotate-3" },
  { product: "keychains", blank: "keychains-blank", print: "truck_heart", place: "bottom-0 right-[3%] z-10 w-[27%] rotate-6" },
];

export default function NameHero() {
  const [name, setName] = useState("Ayesha");
  return (
    <section className="overflow-hidden bg-marigold">
      <div className="container-x grid items-center gap-8 py-9 lg:grid-cols-[1.05fr_1fr] lg:py-12">
        <div>
          <h1 className="display text-[clamp(2.7rem,5.8vw,5rem)]">Personalised gifts for apne log</h1>
          <p className="mt-4 max-w-lg text-lg">Mugs, shirts, keychains and more, with their name and a design they will laugh at or cry over. Delivered all over Pakistan.</p>
          <div className="mt-6 max-w-md">
            <label htmlFor="hero-name" className="font-semibold">Try their name, English ya Urdu</label>
            <input id="hero-name" value={name} onChange={(e) => setName(e.target.value)} onFocus={(e) => e.target.select()} maxLength={14} autoComplete="off" dir="auto" placeholder="Ayesha / عائشہ"
              className="heading mt-1.5 h-14 w-full rounded-2xl bg-white px-5 text-2xl placeholder:text-ink/40" />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/gifts" className="btn btn-primary">Shop all gifts</Link>
            <Link href={`/customise${name.trim() ? `?name=${encodeURIComponent(name.trim())}` : ""}`} className="btn border-2 border-ink hover:bg-ink hover:text-white">Design your own</Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1.06] w-full max-w-xl" role="img" aria-label={`T-shirt, mug and keychain printed with the name ${name}`}>
          {items.map((it) => (
            <div key={it.product} className={`absolute ${it.place}`}><Mockup gift={it} name={name} priority sizes="(min-width: 1024px) 28vw, 56vw" /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

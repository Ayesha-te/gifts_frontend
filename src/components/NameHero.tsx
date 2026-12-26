"use client";

import Link from "next/link";
import { useState } from "react";
import Mockup from "./Mockup";

// Each gift stands in its own arch. The outer two only fit on wider screens.
const arcade = [
  { product: "diaries", blank: "diaries-blank", print: "truck_flowers", tint: "bg-aqua", size: "w-[52%]", show: "hidden lg:block" },
  { product: "mugs", blank: "mugs-blank", print: "pehle_chai", tint: "bg-[#5d7bf0]", size: "w-[80%]", show: "" },
  { product: "tshirts_v_neck", blank: "tshirts_v_neck-black", print: "truck_flowers-dark", tint: "bg-white", size: "w-[82%]", show: "" },
  { product: "tote_bags", blank: "tote_bags-blank", print: "truck_heart", tint: "bg-[#5d7bf0]", size: "w-[60%]", show: "" },
  { product: "keychains", blank: "keychains-blank", print: "truck_heart", tint: "bg-aqua", size: "w-[50%]", show: "hidden lg:block" },
];

export default function NameHero() {
  const [name, setName] = useState("Fatima");
  return (
    <section className="overflow-hidden bg-cobalt text-white">
      <div className="container-x pt-9 text-center lg:pt-14">
        <h1 className="display mx-auto max-w-4xl text-[clamp(2.6rem,6.4vw,5.5rem)] !text-white">Put their name on it</h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">Personalised gifts for apne log, printed to order and delivered all over Pakistan.</p>
        <div className="mx-auto mt-6 flex max-w-xl flex-col gap-2 sm:flex-row">
          <input value={name} onChange={(e) => setName(e.target.value)} onFocus={(e) => e.target.select()} maxLength={14} autoComplete="off" dir="auto" aria-label="Type a name to see it on the gifts" placeholder="Type a name, English ya Urdu"
            className="h-14 w-full min-w-0 rounded-md bg-white sm:w-auto sm:flex-1 px-5 text-xl font-semibold text-ink outline-offset-3 focus-visible:outline-3 focus-visible:outline-aqua placeholder:font-normal placeholder:text-muted" />
          <Link href="/gifts" className="btn h-14 bg-aqua !text-ink hover:bg-white">Shop all gifts</Link>
        </div>
        <div className="mt-9 grid grid-cols-3 items-end gap-2 sm:gap-4 lg:mt-10 lg:grid-cols-5" role="img" aria-label={`Mug, T-shirt, tote bag and more printed with the name ${name}`}>
          {arcade.map((it) => (
            <div key={it.product} className={`relative aspect-[0.62] lg:aspect-[0.72] ${it.show}`}>
              <div className={`arch absolute inset-0 ${it.tint}`} />
              <div className="absolute inset-x-0 top-[24%] bottom-[5%] flex items-center justify-center"><div className={it.size}><Mockup gift={it} name={name} priority sizes="(min-width: 1024px) 20vw, 33vw" /></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

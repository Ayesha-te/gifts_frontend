"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Item = { id: string; ratio: number; print: { left: number; top: number; width: number; height: number }; place: string; label: string };

// `print` is the printable area of each cutout, in percent.
const items: Item[] = [
  { id: "tshirts_v_neck", label: "T-shirt", ratio: 0.904, print: { left: 24, top: 27, width: 52, height: 22 }, place: "left-[17%] top-0 z-10 w-[62%]" },
  { id: "caps", label: "Cap", ratio: 1.137, print: { left: 20, top: 25, width: 62, height: 30 }, place: "right-0 top-[3%] z-20 w-[33%] rotate-6" },
  { id: "mugs", label: "Mug", ratio: 1.145, print: { left: 6, top: 24, width: 57, height: 50 }, place: "bottom-0 left-0 z-20 w-[45%] -rotate-3" },
  { id: "keychains", label: "Keychain", ratio: 0.64, print: { left: 13, top: 50, width: 75, height: 34 }, place: "bottom-0 right-[5%] z-20 w-[25%] rotate-6" },
];

export default function NameHero() {
  const [name, setName] = useState("Ayesha");
  const router = useRouter();
  const shown = name.trim() || "Your name";
  // Fits the print area: width-limited for long names, height-limited for short ones.
  const size = Math.min(34, 165 / Math.max(shown.length, 1));

  return (
    <section className="overflow-hidden bg-marigold">
      <div className="container-x grid items-center gap-10 py-10 lg:grid-cols-[1fr_1.05fr] lg:py-14">
        <div>
          <h1 className="display text-[clamp(2.9rem,6.4vw,5.6rem)]">Gifts with their name on it</h1>
          <p className="mt-5 max-w-md text-lg">Personalised T-shirts, mugs, caps and more, printed to order and delivered across Pakistan.</p>
          <form
            className="mt-8 max-w-lg"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/customise${name.trim() ? `?name=${encodeURIComponent(name.trim())}` : ""}`);
            }}
          >
            <label htmlFor="hero-name" className="font-semibold">Type a name and watch it print</label>
            <div className="mt-2 flex flex-col gap-2 rounded-3xl bg-white p-2 sm:flex-row sm:rounded-full">
              <input
                id="hero-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={(e) => e.target.select()}
                maxLength={16}
                autoComplete="off"
                dir="auto"
                placeholder="Ayesha or عائشہ"
                className="heading min-w-0 flex-1 rounded-full px-5 py-2 text-2xl outline-offset-0 placeholder:text-ink/40"
              />
              <button className="btn btn-primary">Design this gift</button>
            </div>
          </form>
        </div>
        <div className="relative mx-auto aspect-[1.08] w-full max-w-2xl" role="img" aria-label={`T-shirt, cap, mug and keychain printed with the name ${shown}`}>
          {items.map((it, i) => (
            <div key={it.id} className={`absolute ${it.place}`} style={{ aspectRatio: it.ratio }}>
              <Image src={`/cut/${it.id}-blank.webp`} alt="" fill priority={i < 3} sizes="(min-width: 1024px) 30vw, 60vw" className="object-contain drop-shadow-[0_14px_18px_rgba(90,55,0,0.28)]" />
              <div className="absolute z-10 grid place-items-center" style={{ left: `${it.print.left}%`, top: `${it.print.top}%`, width: `${it.print.width}%`, height: `${it.print.height}%`, containerType: "inline-size" }}>
                <span dir="auto" className="display whitespace-nowrap !text-rani" style={{ fontSize: `${size}cqw`, lineHeight: 1.2 }}>{shown}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

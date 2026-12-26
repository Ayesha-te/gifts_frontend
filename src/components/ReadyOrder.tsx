"use client";

import Link from "next/link";
import { useState } from "react";
import Mockup from "./Mockup";
import { WhatsAppIcon } from "./WhatsAppFab";
import { sizesFor, type ReadyGift } from "@/lib/shop";
import { absoluteUrl, whatsappLink } from "@/lib/site";

export default function ReadyOrder({ gift, price }: { gift: ReadyGift; price: string }) {
  const [name, setName] = useState(gift.name);
  const [touched, setTouched] = useState(false);
  const sizes = sizesFor(gift.product);
  const [size, setSize] = useState(sizes[1] ?? "");
  const [qty, setQty] = useState(1);
  const message = [
    `Assalam o Alaikum! I'd like to order: ${gift.title}`,
    name.trim() ? `Name on it: ${name.trim()}` : "No name on it",
    size && `Size: ${size}`,
    `Quantity: ${qty}`,
    "My city: ",
    absoluteUrl(`/gifts/${gift.slug}`),
  ].filter(Boolean).join("\n");
  const wide = gift.product === "tote_bags" || gift.product === "keychains" || gift.product === "diaries" ? "w-[46%]" : "w-[66%]";

  return (
    <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="relative grid aspect-square place-items-center rounded-lg bg-ice lg:sticky lg:top-24 lg:aspect-[0.95] lg:self-start" role="img" aria-label={`Preview of ${gift.title}${name ? ` with ${name}` : ""}`}>
        <div className="arch absolute inset-x-[7%] top-[4%] bottom-0 bg-cobalt" />
        <div className={`relative mt-[12%] ${wide}`}><Mockup gift={gift} name={name} priority sizes="(min-width: 1024px) 45vw, 90vw" /></div>
      </div>
      <div>
        <h1 className="display text-4xl sm:text-6xl">{gift.title}</h1>
        <p className="mt-3 text-lg text-muted">{gift.blurb}</p>
        <p className="heading mt-4 text-2xl">{price}</p>

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="gift-name" className="font-semibold">Name on the gift <span className="font-normal text-muted">(optional, English or Urdu)</span></label>
            <input id="gift-name" dir="auto" maxLength={18} value={name} autoComplete="off" placeholder="Type a name"
              onFocus={(e) => { if (!touched) { e.target.select(); setTouched(true); } }} onChange={(e) => setName(e.target.value)}
              className="heading mt-1.5 h-14 w-full rounded-md border-2 border-ink/15 px-4 text-xl placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-muted" />
          </div>
          {sizes.length > 0 && (
            <fieldset>
              <legend className="font-semibold">Size</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button type="button" key={s} aria-pressed={s === size} onClick={() => setSize(s)} className={`h-12 min-w-14 rounded-md border-2 px-3 font-semibold ${s === size ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink"}`}>{s}</button>
                ))}
              </div>
            </fieldset>
          )}
          <div>
            <span className="font-semibold" id="qty-label">Quantity</span>
            <div className="mt-1.5 flex w-fit items-center rounded-md border-2 border-ink/15" role="group" aria-labelledby="qty-label">
              <button type="button" aria-label="One less" className="h-11 w-12 text-xl" onClick={() => setQty((n) => Math.max(1, n - 1))}>−</button>
              <output className="w-10 text-center font-semibold">{qty}</output>
              <button type="button" aria-label="One more" className="h-11 w-12 text-xl" onClick={() => setQty((n) => Math.min(100, n + 1))}>+</button>
            </div>
          </div>
        </div>

        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-full !py-4 !text-lg"><WhatsAppIcon /> Order on WhatsApp</a>
        <p className="mt-2 text-center text-sm text-muted">Opens a chat with your choices filled in. You pay nothing until we confirm.</p>
        <Link href={`/customise?product=${gift.product}&print=${gift.print.replace("-dark", "")}${name.trim() ? `&name=${encodeURIComponent(name.trim())}` : ""}`} className="btn btn-ghost mt-4 w-full">Change colour, font or design</Link>

        <ul className="mt-8 space-y-3 border-t border-ink/10 pt-6">
          <li><strong>You see it first.</strong> We send the final design before printing.</li>
          <li><strong>Delivered all over Pakistan.</strong> Usually 3 to 7 working days. <Link href="/delivery" className="text-cobalt underline underline-offset-4">Check your city</Link></li>
          <li><strong>Our mistake, our problem.</strong> Damaged or wrong? We replace or refund it. <Link href="/refund-policy" className="text-cobalt underline underline-offset-4">Refund policy</Link></li>
        </ul>
      </div>
    </div>
  );
}

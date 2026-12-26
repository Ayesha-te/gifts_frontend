"use client";

import { useEffect, useState } from "react";
import ShopCard, { shopGrid } from "./ShopCard";
import { people, readyGifts } from "@/lib/shop";

const occasions = [["birthday", "Birthday"], ["wedding", "Wedding"], ["eid", "Eid"], ["new-year", "New Year"]];
const types: [string, string][] = [["mugs", "Mugs"], ["tea_coasters", "Coasters"], ["tshirts_v_neck", "T-shirts"], ["tshirts_polo", "Polos"], ["hoodies", "Hoodies"], ["caps", "Caps"], ["tote_bags", "Tote bags"], ["keychains", "Keychains"], ["name_plates", "Name plates"], ["diaries", "Diaries"]];

/** Search plus three plain dropdowns. All gifts are in the first render, so search engines see every link. */
export default function GiftFinder() {
  const [q, setQ] = useState("");
  const [who, setWho] = useState("");
  const [occasion, setOccasion] = useState("");
  const [type, setType] = useState("");
  // The header search sends people here with ?q=
  useEffect(() => setQ(new URLSearchParams(window.location.search).get("q") ?? ""), []);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const typeName = Object.fromEntries(types);
  const list = readyGifts.filter((g) => {
    const text = `${g.title} ${g.blurb} ${typeName[g.product]} ${g.occasions.join(" ")}`.toLowerCase();
    return (!who || g.who.includes(who)) && (!occasion || g.occasions.includes(occasion)) && (!type || g.product === type) && words.every((w) => text.includes(w));
  });
  const select = "h-12 w-full rounded-md border-2 border-ink/10 bg-white px-3 font-medium";
  const clear = () => { setQ(""); setWho(""); setOccasion(""); setType(""); };
  return (
    <div>
      <div role="search" className="grid grid-cols-2 gap-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search gifts" placeholder="Search chai, Eid, doctor…" className="col-span-2 h-12 rounded-md border-2 border-ink/10 px-4 placeholder:text-muted lg:col-span-1" />
        <select aria-label="Who is it for?" className={select} value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="">Anyone</option>
          {people.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
        <select aria-label="Occasion" className={select} value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          <option value="">Any occasion</option>
          {occasions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select aria-label="Product" className={`${select} col-span-2 lg:col-span-1`} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Any product</option>
          {types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "gift" : "gifts"}
        {(q || who || occasion || type) && <button type="button" onClick={clear} className="ml-3 font-semibold text-cobalt underline-offset-4 hover:underline">Clear filters</button>}
      </p>
      <div className={`mt-4 ${shopGrid}`}>
        {list.map((g, i) => <ShopCard key={g.slug} gift={g} priority={i < 4} />)}
      </div>
      {!list.length && <p className="rounded-lg bg-ice p-8 text-lg">Nothing matches that yet. Clear the filters, or send us your idea on WhatsApp and we will make it.</p>}
    </div>
  );
}
